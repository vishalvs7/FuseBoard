import { doc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { firestoreService } from './firestore.service';
import type { Contact, PaginatedResponse } from '@/types';

class ContactService {
  private static instance: ContactService;

  private constructor() {}

  static getInstance(): ContactService {
    if (!ContactService.instance) {
      ContactService.instance = new ContactService();
    }
    return ContactService.instance;
  }

  // ====================
  // HELPER METHODS
  // ====================

  /**
   * Remove undefined values from an object (Firestore doesn't accept undefined)
   */
  private removeUndefinedFields(obj: any): any {
    if (obj === null || obj === undefined) {
      return obj;
    }

    if (Array.isArray(obj)) {
      return obj.map(item => this.removeUndefinedFields(item));
    }

    if (typeof obj === 'object' && !(obj instanceof Date) && !(obj instanceof Timestamp)) {
      const cleanObj: any = {};
      for (const key in obj) {
        if (obj[key] !== undefined) {
          cleanObj[key] = this.removeUndefinedFields(obj[key]);
        }
      }
      return cleanObj;
    }

    return obj;
  }

  /**
   * Prepare contact data for Firestore - ensure no undefined values
   */
  private prepareContactData(contactData: Partial<Contact>): Omit<Contact, 'id' | 'createdAt' | 'updatedAt'> {
    // First remove all undefined values
    const cleanData = this.removeUndefinedFields(contactData);

    // Extract marketing data with defaults
    const incomingMarketing = cleanData.marketing || {};
    const marketing = {
      subscribed: incomingMarketing.subscribed ?? true,
      totalEmailsSent: incomingMarketing.totalEmailsSent ?? 0,
      totalOpens: incomingMarketing.totalOpens ?? 0,
      totalClicks: incomingMarketing.totalClicks ?? 0,
      score: incomingMarketing.score ?? 0,
      // Optional fields - only include if they exist
      ...(incomingMarketing.lastEmailSent && { lastEmailSent: incomingMarketing.lastEmailSent }),
      ...(incomingMarketing.lastEmailOpened && { lastEmailOpened: incomingMarketing.lastEmailOpened }),
      ...(incomingMarketing.lastEmailClicked && { lastEmailClicked: incomingMarketing.lastEmailClicked })
    };

    // Extract sales data with defaults
    const incomingSales = cleanData.sales || {};
    const sales = {
      dealIds: incomingSales.dealIds || [],
      // Optional fields - only include if they exist
      ...(incomingSales.ownerId && { ownerId: incomingSales.ownerId }),
      ...(incomingSales.lastContact && { lastContact: incomingSales.lastContact }),
      ...(incomingSales.nextFollowUp && { nextFollowUp: incomingSales.nextFollowUp })
    };

    // Build the complete contact data
    const fullContactData: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'> = {
      email: cleanData.email || '',
      companyId: cleanData.companyId || '',
      status: cleanData.status || 'lead',
      source: cleanData.source || 'manual',
      tags: cleanData.tags || [],
      customFields: cleanData.customFields || {},
      
      // Optional fields - only include if they have values
      ...(cleanData.firstName && { firstName: cleanData.firstName }),
      ...(cleanData.lastName && { lastName: cleanData.lastName }),
      ...(cleanData.phone && { phone: cleanData.phone }),
      ...(cleanData.company && { company: cleanData.company }),
      ...(cleanData.notes && { notes: cleanData.notes }),
      ...(cleanData.location && { location: cleanData.location }),
      
      // Required objects
      marketing,
      sales
    };

    return fullContactData;
  }

  // ====================
  // CRUD OPERATIONS
  // ====================

  async getContact(contactId: string): Promise<Contact | null> {
    return await firestoreService.getDoc<Contact>('contacts', contactId);
  }

  async getContactsByCompany(
    companyId: string, 
    options?: {
      status?: Contact['status'];
      tags?: string[];
      search?: string;
      page?: number;
      limit?: number;
    }
  ): Promise<PaginatedResponse<Contact>> {
    const limit = options?.limit || 20;
    const page = options?.page || 1;
    
    const whereConditions: Array<[string, any, any?]> = [['companyId', '==', companyId]];

    if (options?.status) {
      whereConditions.push(['status', '==', options.status]);
    }

    const paginationResult = await firestoreService.getPaginated<Contact>(
      'contacts',
      limit,
      {
        where: whereConditions,
        orderBy: ['createdAt', 'desc']
      }
    );

    let contacts = paginationResult.items;

    // Apply search filter if provided
    if (options?.search) {
      const searchLower = options.search.toLowerCase();
      contacts = contacts.filter(contact =>
        contact.email.toLowerCase().includes(searchLower) ||
        contact.firstName?.toLowerCase().includes(searchLower) ||
        contact.lastName?.toLowerCase().includes(searchLower) ||
        contact.company?.toLowerCase().includes(searchLower)
      );
    }

    // Apply tag filter if provided (client-side)
    if (options?.tags && options.tags.length > 0) {
      contacts = contacts.filter(contact =>
        options.tags!.some(tag => contact.tags.includes(tag))
      );
    }

    return {
      items: contacts,
      total: contacts.length,
      page,
      limit,
      hasMore: paginationResult.hasMore
    };
  }

  async createContact(contactData: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Promise<Contact & { id: string }> {
    // Prepare the data for Firestore
    const preparedData = this.prepareContactData(contactData);
    
    console.log('Creating contact with prepared data:', preparedData);
    
    const contact = await firestoreService.create<Contact>('contacts', preparedData);
    
    // Update company stats
    await this.updateCompanyStats(contact.companyId, 'totalContacts', 1);

    return contact as Contact & { id: string };
  }

  async updateContact(contactId: string, updates: Partial<Contact>): Promise<void> {
    // Prepare updates for Firestore
    const preparedUpdates = this.removeUndefinedFields(updates);
    await firestoreService.update('contacts', contactId, preparedUpdates);
  }

  async deleteContact(contactId: string): Promise<void> {
    const contact = await this.getContact(contactId);
    if (!contact) return;

    await firestoreService.delete('contacts', contactId);
    
    // Update company stats
    await this.updateCompanyStats(contact.companyId, 'totalContacts', -1);
  }

  async batchImportContacts(
    companyId: string, 
    contacts: Array<Omit<Contact, 'id' | 'companyId' | 'createdAt' | 'updatedAt'>>
  ): Promise<Array<Contact & { id: string }>> {
    const contactsWithDefaults = contacts.map(contact => ({
      ...contact,
      companyId
    }));

    const createdContacts = await firestoreService.batchCreate<Contact>('contacts', contactsWithDefaults);
    
    // Update company stats
    await this.updateCompanyStats(companyId, 'totalContacts', createdContacts.length);

    return createdContacts as Array<Contact & { id: string }>;
  }

  // ====================
  // LEAD SCORING
  // ====================

  async updateLeadScore(contactId: string, points: number): Promise<void> {
    const contact = await this.getContact(contactId);
    if (!contact) return;

    const newScore = Math.min(100, Math.max(0, contact.marketing.score + points));
    
    await firestoreService.update('contacts', contactId, {
      'marketing.score': newScore
    });
  }

  async getHighValueContacts(companyId: string, threshold: number = 70): Promise<Contact[]> {
    return await firestoreService.getAll<Contact>('contacts', {
      where: [
        ['companyId', '==', companyId],
        ['marketing.score', '>=', threshold]
      ],
      orderBy: ['marketing.score', 'desc'],
      limit: 50
    });
  }

  // ====================
  // TAG MANAGEMENT
  // ====================

  async addTagToContact(contactId: string, tag: string): Promise<void> {
    const contact = await this.getContact(contactId);
    if (!contact) return;

    const updatedTags = [...new Set([...contact.tags, tag])];
    
    await firestoreService.update('contacts', contactId, {
      tags: updatedTags
    });
  }

  async removeTagFromContact(contactId: string, tag: string): Promise<void> {
    const contact = await this.getContact(contactId);
    if (!contact) return;

    const updatedTags = contact.tags.filter(t => t !== tag);
    
    await firestoreService.update('contacts', contactId, {
      tags: updatedTags
    });
  }

  // ====================
  // EMAIL ENGAGEMENT
  // ====================

  async recordEmailOpen(contactId: string, emailId: string): Promise<void> {
    await firestoreService.runTransaction(async (transaction: any) => {
      const contactRef = doc(db, 'contacts', contactId);
      const contactDoc = await transaction.get(contactRef);
      
      if (!contactDoc.exists()) return;

      const contact = contactDoc.data();
      const newOpens = contact.marketing.totalOpens + 1;
      const newScore = Math.min(100, contact.marketing.score + 5); // +5 points for opening
      
      transaction.update(contactRef, {
        'marketing.lastEmailOpened': Timestamp.now(),
        'marketing.totalOpens': newOpens,
        'marketing.score': newScore
      });
    });
  }

  async recordEmailClick(contactId: string, emailId: string): Promise<void> {
    await firestoreService.runTransaction(async (transaction: any) => {
      const contactRef = doc(db, 'contacts', contactId);
      const contactDoc = await transaction.get(contactRef);
      
      if (!contactDoc.exists()) return;

      const contact = contactDoc.data();
      const newClicks = contact.marketing.totalClicks + 1;
      const newScore = Math.min(100, contact.marketing.score + 10); // +10 points for clicking
      
      transaction.update(contactRef, {
        'marketing.lastEmailClicked': Timestamp.now(),
        'marketing.totalClicks': newClicks,
        'marketing.score': newScore
      });
    });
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

    const currentValue = company.stats?.[statField] || 0;
    const newValue = Math.max(0, currentValue + delta);

    await firestoreService.update('companies', companyId, {
      [`stats.${statField}`]: newValue
    });
  }

  // ====================
  // ANALYTICS
  // ====================

  async getContactsBySource(companyId: string): Promise<Record<string, number>> {
    const contacts = await firestoreService.getAll<Contact>('contacts', {
      where: [['companyId', '==', companyId]]
    });

    const sources: Record<string, number> = {};
    
    contacts.forEach(contact => {
      const source = contact.source || 'unknown';
      sources[source] = (sources[source] || 0) + 1;
    });

    return sources;
  }

  async getContactsByStatus(companyId: string): Promise<Record<string, number>> {
    const contacts = await firestoreService.getAll<Contact>('contacts', {
      where: [['companyId', '==', companyId]]
    });

    const statuses: Record<string, number> = {};
    
    contacts.forEach(contact => {
      const status = contact.status;
      statuses[status] = (statuses[status] || 0) + 1;
    });

    return statuses;
  }
}

// ====================
// EXPORT SINGLETON INSTANCE
// ====================

export const contactService = ContactService.getInstance();
export default contactService;