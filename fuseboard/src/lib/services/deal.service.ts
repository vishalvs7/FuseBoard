import { firestoreService } from './firestore.service';
import type { Deal, Contact, PipelineStage } from '@/types';

class DealService {
  private static instance: DealService;

  private constructor() {}

  static getInstance(): DealService {
    if (!DealService.instance) {
      DealService.instance = new DealService();
    }
    return DealService.instance;
  }

  // ====================
  // CRUD OPERATIONS
  // ====================

  async getDeal(dealId: string): Promise<Deal | null> {
    return await firestoreService.getDoc<Deal>('deals', dealId);
  }

  async getDealsByCompany(
    companyId: string, 
    options?: {
      stage?: Deal['stage'];
      ownerId?: string;
      contactId?: string;
      page?: number;
      limit?: number;
    }
  ): Promise<Deal[]> {
    const whereConditions: Array<[string, any, any?]> = [['companyId', '==', companyId]];

    if (options?.stage) {
      whereConditions.push(['stage', '==', options.stage]);
    }

    if (options?.ownerId) {
      whereConditions.push(['ownerId', '==', options.ownerId]);
    }

    if (options?.contactId) {
      whereConditions.push(['contactId', '==', options.contactId]);
    }

    return await firestoreService.getAll<Deal>('deals', {
      where: whereConditions,
      orderBy: ['createdAt', 'desc'],
      limit: options?.limit || 50
    });
  }

  async createDeal(dealData: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>): Promise<Deal & { id: string }> {
    const fullDealData = {
      ...dealData,
      tags: dealData.tags || [],
      customFields: dealData.customFields || {},
      attachmentUrls: dealData.attachmentUrls || []
    };

    const deal = await firestoreService.create<Deal>('deals', fullDealData);
    
    // Update company stats
    await this.updateCompanyStats(deal.companyId, 'openDeals', 1);
    await this.updateCompanyStats(deal.companyId, 'pipelineValue', deal.amount);

    return deal;
  }

  async updateDeal(dealId: string, updates: Partial<Deal>): Promise<void> {
    const deal = await this.getDeal(dealId);
    if (!deal) return;

    // Handle amount changes for pipeline value
    if (updates.amount !== undefined && updates.amount !== deal.amount) {
      const amountDelta = updates.amount - deal.amount;
      await this.updateCompanyStats(deal.companyId, 'pipelineValue', amountDelta);
    }

    // Handle stage changes for open deals count
    if (updates.stage && updates.stage !== deal.stage) {
      const newStageIsClosed = updates.stage.includes('closed');
      const oldStageIsClosed = deal.stage.includes('closed');

      if (!oldStageIsClosed && newStageIsClosed) {
        await this.updateCompanyStats(deal.companyId, 'openDeals', -1);
        
        // If won, update monthly revenue
        if (updates.stage === 'closed_won' && updates.actualClose) {
          await this.updateCompanyStats(deal.companyId, 'monthlyRevenue', deal.amount);
        }
      } else if (oldStageIsClosed && !newStageIsClosed) {
        await this.updateCompanyStats(deal.companyId, 'openDeals', 1);
        
        // If moving from won back to open, remove from revenue
        if (deal.stage === 'closed_won') {
          await this.updateCompanyStats(deal.companyId, 'monthlyRevenue', -deal.amount);
        }
      }
    }

    await firestoreService.update('deals', dealId, updates);
  }

  async deleteDeal(dealId: string): Promise<void> {
    const deal = await this.getDeal(dealId);
    if (!deal) return;

    // Update company stats
    if (!deal.stage.includes('closed')) {
      await this.updateCompanyStats(deal.companyId, 'openDeals', -1);
    }
    
    if (!deal.stage.includes('closed')) {
      await this.updateCompanyStats(deal.companyId, 'pipelineValue', -deal.amount);
    }
    
    if (deal.stage === 'closed_won') {
      await this.updateCompanyStats(deal.companyId, 'monthlyRevenue', -deal.amount);
    }

    await firestoreService.delete('deals', dealId);
  }

  // ====================
  // DEAL PIPELINE MANAGEMENT
  // ====================

  async moveDealToStage(dealId: string, newStage: Deal['stage']): Promise<void> {
    const deal = await this.getDeal(dealId);
    if (!deal) return;

    const stageProbabilities: Record<Deal['stage'], number> = {
      lead: 10,
      qualified: 30,
      proposal: 50,
      negotiation: 70,
      closed_won: 100,
      closed_lost: 0
    };

    await this.updateDeal(dealId, {
      stage: newStage,
      probability: stageProbabilities[newStage],
      ...(newStage.includes('closed') ? { actualClose: new Date() } : {})
    });
  }

  async updateDealProbability(dealId: string, probability: number): Promise<void> {
    await firestoreService.update('deals', dealId, {
      probability: Math.min(100, Math.max(0, probability))
    });
  }

  async setExpectedCloseDate(dealId: string, date: Date): Promise<void> {
    await firestoreService.update('deals', dealId, {
      expectedClose: date
    });
  }

  // ====================
  // PIPELINE ANALYTICS
  // ====================

  async getPipelineSummary(companyId: string): Promise<{
    stages: Record<string, { count: number; value: number }>;
    totalValue: number;
    weightedValue: number;
  }> {
    const deals = await this.getDealsByCompany(companyId);
    
    const stages: Record<string, { count: number; value: number }> = {};
    let totalValue = 0;
    let weightedValue = 0;

    deals.forEach(deal => {
      if (!deal.stage.includes('closed')) {
        const stage = deal.stage;
        if (!stages[stage]) {
          stages[stage] = { count: 0, value: 0 };
        }
        
        stages[stage].count += 1;
        stages[stage].value += deal.amount;
        totalValue += deal.amount;
        weightedValue += deal.amount * (deal.probability / 100);
      }
    });

    return { stages, totalValue, weightedValue };
  }

  async getDealsByStage(companyId: string, stage: Deal['stage']): Promise<Deal[]> {
    return await this.getDealsByCompany(companyId, { stage });
  }

  async getOverdueDeals(companyId: string): Promise<Deal[]> {
    const deals = await this.getDealsByCompany(companyId);
    const now = new Date();
    
    return deals.filter(deal => 
      !deal.stage.includes('closed') && 
      deal.expectedClose && 
      deal.expectedClose < now
    );
  }

  async getDealsClosingThisMonth(companyId: string): Promise<Deal[]> {
    const deals = await this.getDealsByCompany(companyId);
    const now = new Date();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    
    return deals.filter(deal => 
      !deal.stage.includes('closed') && 
      deal.expectedClose && 
      deal.expectedClose >= now && 
      deal.expectedClose <= endOfMonth
    );
  }

  // ====================
  // OWNER & TEAM MANAGEMENT
  // ====================

  async assignDealToOwner(dealId: string, ownerId: string): Promise<void> {
    await firestoreService.update('deals', dealId, {
      ownerId
    });
  }

  async getDealsByOwner(companyId: string, ownerId: string): Promise<Deal[]> {
    return await this.getDealsByCompany(companyId, { ownerId });
  }

  async getTeamPerformance(
    companyId: string, 
    startDate: Date, 
    endDate: Date
  ): Promise<Record<string, { won: number; lost: number; value: number }>> {
    const deals = await this.getDealsByCompany(companyId);
    
    const performance: Record<string, { won: number; lost: number; value: number }> = {};

    deals.forEach(deal => {
      if (deal.actualClose && deal.actualClose >= startDate && deal.actualClose <= endDate) {
        const ownerId = deal.ownerId;
        if (!performance[ownerId]) {
          performance[ownerId] = { won: 0, lost: 0, value: 0 };
        }

        if (deal.stage === 'closed_won') {
          performance[ownerId].won += 1;
          performance[ownerId].value += deal.amount;
        } else if (deal.stage === 'closed_lost') {
          performance[ownerId].lost += 1;
        }
      }
    });

    return performance;
  }

  // ====================
  // HELPER METHODS
  // ====================

  private async updateCompanyStats(
    companyId: string, 
    statField: string, 
    delta: number
  ): Promise<void> {
    const company = await firestoreService.getDoc<any>('companies', companyId);
    if (!company) return;

    const currentValue = company.stats[statField] || 0;
    const newValue = Math.max(0, currentValue + delta);

    await firestoreService.update('companies', companyId, {
      [`stats.${statField}`]: newValue
    });
  }

  // ====================
  // CONTACT RELATIONSHIPS
  // ====================

  async getDealsForContact(contactId: string): Promise<Deal[]> {
    return await firestoreService.getAll<Deal>('deals', {
      where: [['contactId', '==', contactId]],
      orderBy: ['createdAt', 'desc']
    });
  }

  async linkDealToContact(dealId: string, contactId: string): Promise<void> {
    await firestoreService.update('deals', dealId, {
      contactId
    });
  }
}

// ====================
// EXPORT SINGLETON INSTANCE
// ====================

export const dealService = DealService.getInstance();
export default dealService;