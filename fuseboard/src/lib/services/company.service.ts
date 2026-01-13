import { firestoreService } from './firestore.service';
import type { Company, UserProfile } from '@/types';

class CompanyService {
  private static instance: CompanyService;

  private constructor() {}

  static getInstance(): CompanyService {
    if (!CompanyService.instance) {
      CompanyService.instance = new CompanyService();
    }
    return CompanyService.instance;
  }

  async getCompany(companyId: string): Promise<Company | null> {
    return await firestoreService.getDoc<Company>('companies', companyId);
  }

  async updateCompany(companyId: string, updates: Partial<Company>): Promise<void> {
    await firestoreService.update('companies', companyId, updates);
  }

  async updateCompanyStats(
    companyId: string,
    statsUpdate: Partial<Company['stats']>
  ): Promise<void> {
    const company = await this.getCompany(companyId);
    if (!company) return;

    const updatedStats = {
      ...company.stats,
      ...statsUpdate
    };

    await this.updateCompany(companyId, {
      stats: updatedStats
    });
  }

  async getCompanyMembers(companyId: string): Promise<UserProfile[]> {
    return await firestoreService.getAll<UserProfile>('users', {
      where: [['companyId', '==', companyId]]
    });
  }
}

export const companyService = CompanyService.getInstance();
export default companyService;