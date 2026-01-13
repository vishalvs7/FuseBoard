import { firestoreService } from './firestore.service';
import type { Campaign, Contact } from '@/types';

class CampaignService {
  private static instance: CampaignService;

  private constructor() {}

  static getInstance(): CampaignService {
    if (!CampaignService.instance) {
      CampaignService.instance = new CampaignService();
    }
    return CampaignService.instance;
  }

  // ====================
  // CRUD OPERATIONS
  // ====================

  async getCampaign(campaignId: string): Promise<Campaign | null> {
    return await firestoreService.getDoc<Campaign>('campaigns', campaignId);
  }

  async getCampaignsByCompany(
    companyId: string, 
    options?: {
      status?: Campaign['status'];
      type?: Campaign['type'];
      page?: number;
      limit?: number;
    }
  ): Promise<Campaign[]> {
    const whereConditions: Array<[string, any, any?]> = [['companyId', '==', companyId]];

    if (options?.status) {
      whereConditions.push(['status', '==', options.status]);
    }

    if (options?.type) {
      whereConditions.push(['type', '==', options.type]);
    }

    return await firestoreService.getAll<Campaign>('campaigns', {
      where: whereConditions,
      orderBy: ['createdAt', 'desc'],
      limit: options?.limit || 50
    });
  }

  async createCampaign(campaignData: Omit<Campaign, 'id' | 'createdAt' | 'updatedAt'>): Promise<Campaign & { id: string }> {
    // Destructure to separate stats from other data
    const { stats: incomingStats, ...restData } = campaignData;
    
    // Create stats object with proper merging using nullish coalescing
    const stats = {
      sent: incomingStats?.sent ?? 0,
      delivered: incomingStats?.delivered ?? 0,
      opened: incomingStats?.opened ?? 0,
      clicked: incomingStats?.clicked ?? 0,
      bounced: incomingStats?.bounced ?? 0,
      unsubscribed: incomingStats?.unsubscribed ?? 0,
      complaints: incomingStats?.complaints ?? 0,
      uniqueOpens: incomingStats?.uniqueOpens ?? 0,
      uniqueClicks: incomingStats?.uniqueClicks ?? 0,
      openRate: incomingStats?.openRate ?? 0,
      clickRate: incomingStats?.clickRate ?? 0
    };

    const fullCampaignData: Omit<Campaign, 'id' | 'createdAt' | 'updatedAt'> = {
      ...restData,
      stats,
      tracking: campaignData.tracking || {}
    };

    const campaign = await firestoreService.create<Campaign>('campaigns', fullCampaignData);
    
    // Update company stats if campaign is active
    if (campaignData.status === 'active') {
      await this.updateCompanyStats(campaign.companyId, 'activeCampaigns', 1);
    }

    return campaign as Campaign & { id: string };
  }

  async updateCampaign(campaignId: string, updates: Partial<Campaign>): Promise<void> {
    const campaign = await this.getCampaign(campaignId);
    if (!campaign) return;

    // Handle status changes for stats
    if (updates.status && updates.status !== campaign.status) {
      if (campaign.status === 'active' && updates.status !== 'active') {
        await this.updateCompanyStats(campaign.companyId, 'activeCampaigns', -1);
      } else if (campaign.status !== 'active' && updates.status === 'active') {
        await this.updateCompanyStats(campaign.companyId, 'activeCampaigns', 1);
      }
    }

    await firestoreService.update('campaigns', campaignId, updates);
  }

  async deleteCampaign(campaignId: string): Promise<void> {
    const campaign = await this.getCampaign(campaignId);
    if (!campaign) return;

    // Update company stats if campaign was active
    if (campaign.status === 'active') {
      await this.updateCompanyStats(campaign.companyId, 'activeCampaigns', -1);
    }

    await firestoreService.delete('campaigns', campaignId);
  }

  // ====================
  // CAMPAIGN EXECUTION
  // ====================

  async scheduleCampaign(campaignId: string, scheduleDate: Date): Promise<void> {
    await firestoreService.update('campaigns', campaignId, {
      status: 'scheduled',
      scheduledAt: scheduleDate
    });
  }

  async startCampaign(campaignId: string): Promise<void> {
    await firestoreService.update('campaigns', campaignId, {
      status: 'active',
      sentAt: new Date()
    });

    const campaign = await this.getCampaign(campaignId);
    if (campaign) {
      await this.updateCompanyStats(campaign.companyId, 'activeCampaigns', 1);
    }
  }

  async completeCampaign(campaignId: string): Promise<void> {
    await firestoreService.update('campaigns', campaignId, {
      status: 'completed',
      completedAt: new Date()
    });

    const campaign = await this.getCampaign(campaignId);
    if (campaign) {
      await this.updateCompanyStats(campaign.companyId, 'activeCampaigns', -1);
    }
  }

  // ====================
  // STATS & ANALYTICS
  // ====================

  async updateCampaignStats(
    campaignId: string, 
    statsUpdate: Partial<Campaign['stats']>
  ): Promise<void> {
    const campaign = await this.getCampaign(campaignId);
    if (!campaign) return;

    const updatedStats = {
      ...campaign.stats,
      ...statsUpdate
    };

    // Calculate rates
    if (updatedStats.sent > 0) {
      updatedStats.openRate = (updatedStats.uniqueOpens / updatedStats.sent) * 100;
      updatedStats.clickRate = (updatedStats.uniqueClicks / updatedStats.sent) * 100;
    }

    await firestoreService.update('campaigns', campaignId, {
      stats: updatedStats
    });
  }

  async getCampaignPerformance(
    companyId: string, 
    startDate: Date, 
    endDate: Date
  ): Promise<{
    totalCampaigns: number;
    totalSent: number;
    averageOpenRate: number;
    averageClickRate: number;
    topPerformers: Campaign[];
  }> {
    const campaigns = await this.getCampaignsByCompany(companyId);

    const filteredCampaigns = campaigns.filter(campaign => {
      const sentAt = campaign.sentAt;
      if (!sentAt) return false;
      
      const sentDate = sentAt instanceof Date ? sentAt : new Date((sentAt as any).seconds * 1000);
      return sentDate >= startDate && sentDate <= endDate;
    });

    const totalSent = filteredCampaigns.reduce((sum, campaign) => sum + campaign.stats.sent, 0);
    const totalOpens = filteredCampaigns.reduce((sum, campaign) => sum + campaign.stats.uniqueOpens, 0);
    const totalClicks = filteredCampaigns.reduce((sum, campaign) => sum + campaign.stats.uniqueClicks, 0);

    const averageOpenRate = totalSent > 0 ? (totalOpens / totalSent) * 100 : 0;
    const averageClickRate = totalSent > 0 ? (totalClicks / totalSent) * 100 : 0;

    // Get top 5 performers by open rate
    const topPerformers = [...filteredCampaigns]
      .sort((a, b) => b.stats.openRate - a.stats.openRate)
      .slice(0, 5);

    return {
      totalCampaigns: filteredCampaigns.length,
      totalSent,
      averageOpenRate,
      averageClickRate,
      topPerformers
    };
  }

  // ====================
  // CONTACT MANAGEMENT
  // ====================

  async addContactsToCampaign(campaignId: string, contactIds: string[]): Promise<void> {
    const campaign = await this.getCampaign(campaignId);
    if (!campaign) return;

    // This would typically update the campaign's recipient lists
    // For now, we'll just update a hypothetical field
    // In reality, this would interface with Brevo API
    console.log(`Adding ${contactIds.length} contacts to campaign ${campaignId}`);
  }

  async getCampaignContacts(campaignId: string): Promise<Contact[]> {
    // This would fetch contacts who received this campaign
    // For now, return empty array
    return [];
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
  // BREVO INTEGRATION HELPERS
  // ====================

  async syncWithBrevo(companyId: string, brevoApiKey: string): Promise<{
    campaignsSynced: number;
    contactsSynced: number;
  }> {
    // This will be implemented in Phase 2
    // For now, return mock data
    console.log(`Syncing with Brevo for company ${companyId}`);
    
    return {
      campaignsSynced: 0,
      contactsSynced: 0
    };
  }
}

// ====================
// EXPORT SINGLETON INSTANCE
// ====================

export const campaignService = CampaignService.getInstance();
export default campaignService;