import { firestoreService } from './firestore.service';
import type { 
  Activity, 
  Contact, 
  Deal, 
  UserProfile,
  EmailActivityDetails,
  CallActivityDetails,
  MeetingActivityDetails,
  TaskActivityDetails,
  FileActivityDetails,
  FirestoreDate
} from '@/types';
import { Timestamp } from 'firebase/firestore';

// Helper function to convert FirestoreDate to Date
const convertToDate = (date: FirestoreDate): Date => {
  if (date instanceof Timestamp) {
    return date.toDate();
  }
  return date as Date;
};

class ActivityService {
  private static instance: ActivityService;

  private constructor() {}

  static getInstance(): ActivityService {
    if (!ActivityService.instance) {
      ActivityService.instance = new ActivityService();
    }
    return ActivityService.instance;
  }

  // ====================
  // CRUD OPERATIONS
  // ====================

  async getActivity(activityId: string): Promise<Activity | null> {
    return await firestoreService.getDoc<Activity>('activities', activityId);
  }

  async getActivities(
    companyId: string,
    options?: {
      type?: Activity['type'];
      userId?: string;
      contactId?: string;
      dealId?: string;
      startDate?: Date;
      endDate?: Date;
      limit?: number;
    }
  ): Promise<Activity[]> {
    const whereConditions: Array<[string, any, any?]> = [['companyId', '==', companyId]];

    if (options?.type) {
      whereConditions.push(['type', '==', options.type]);
    }

    if (options?.userId) {
      whereConditions.push(['userId', '==', options.userId]);
    }

    if (options?.contactId) {
      whereConditions.push(['contactId', '==', options.contactId]);
    }

    if (options?.dealId) {
      whereConditions.push(['dealId', '==', options.dealId]);
    }

    const activities = await firestoreService.getAll<Activity>('activities', {
      where: whereConditions,
      orderBy: ['date', 'desc'],
      limit: options?.limit || 100
    });

    // Apply date filtering if needed
    let filteredActivities = activities;
    
    if (options?.startDate || options?.endDate) {
      filteredActivities = filteredActivities.filter(activity => {
        const activityDate = convertToDate(activity.date);
        
        if (options.startDate && activityDate < options.startDate) {
          return false;
        }
        
        if (options.endDate && activityDate > options.endDate) {
          return false;
        }
        
        return true;
      });
    }

    return filteredActivities;
  }

  async createActivity(activityData: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Promise<Activity & { id: string }> {
    const fullActivityData = {
      ...activityData,
      details: activityData.details || {}
    };

    return await firestoreService.create<Activity>('activities', fullActivityData);
  }

  async updateActivity(activityId: string, updates: Partial<Activity>): Promise<void> {
    await firestoreService.update('activities', activityId, updates);
  }

  async deleteActivity(activityId: string): Promise<void> {
    await firestoreService.delete('activities', activityId);
  }

  // ====================
  // ACTIVITY TYPES - WITH PROPER TYPING
  // ====================

  async logEmailActivity(
    companyId: string,
    userId: string,
    contactId: string,
    emailDetails: {
      subject: string;
      emailId?: string;
      opened?: boolean;
      clicked?: boolean;
    }
  ): Promise<Activity & { id: string }> {
    const details: EmailActivityDetails = {
      emailId: emailDetails.emailId,
      subject: emailDetails.subject,
      opened: emailDetails.opened || false,
      clicked: emailDetails.clicked || false
    };

    return await this.createActivity({
      companyId,
      userId,
      contactId,
      type: 'email',
      title: `Email sent: ${emailDetails.subject}`,
      description: `Email sent to contact`,
      date: new Date(),
      details
    });
  }

  async logCallActivity(
    companyId: string,
    userId: string,
    contactId: string | undefined,
    dealId: string | undefined,
    callDetails: {
      participants?: string[];
      duration?: number;
      outcome?: string;
      notes?: string;
    } = {}
  ): Promise<Activity & { id: string }> {
    const title = contactId ? 'Phone call with contact' : dealId ? 'Phone call about deal' : 'Phone call';
    const details: CallActivityDetails = {
      participants: callDetails.participants || [],
      outcome: callDetails.outcome,
      duration: callDetails.duration
    };
    
    return await this.createActivity({
      companyId,
      userId,
      contactId,
      dealId,
      type: 'call',
      title,
      description: callDetails.notes,
      date: new Date(),
      duration: callDetails.duration,
      details
    });
  }

  async logMeetingActivity(
    companyId: string,
    userId: string,
    contactId: string | undefined,
    dealId: string | undefined,
    meetingDetails: {
      participants?: string[];
      duration?: number;
      outcome?: string;
      notes?: string;
      location?: string;
    } = {}
  ): Promise<Activity & { id: string }> {
    const title = contactId ? 'Meeting with contact' : dealId ? 'Meeting about deal' : 'Meeting';
    const details: MeetingActivityDetails = {
      participants: meetingDetails.participants || [],
      outcome: meetingDetails.outcome,
      duration: meetingDetails.duration,
      location: meetingDetails.location
    };
    
    return await this.createActivity({
      companyId,
      userId,
      contactId,
      dealId,
      type: 'meeting',
      title,
      description: meetingDetails.notes,
      date: new Date(),
      duration: meetingDetails.duration,
      details
    });
  }

  async logNoteActivity(
    companyId: string,
    userId: string,
    contactId: string | undefined,
    dealId: string | undefined,
    noteDetails: {
      content: string;
    }
  ): Promise<Activity & { id: string }> {
    const title = contactId ? 'Note added to contact' : dealId ? 'Note added to deal' : 'Note created';
    
    return await this.createActivity({
      companyId,
      userId,
      contactId,
      dealId,
      type: 'note',
      title,
      description: noteDetails.content,
      date: new Date(),
      details: {}
    });
  }

  async logTaskActivity(
    companyId: string,
    userId: string,
    taskDetails: {
      title: string;
      description?: string;
      dueDate?: Date;
      completed?: boolean;
      contactId?: string;
      dealId?: string;
    }
  ): Promise<Activity & { id: string }> {
    const details: TaskActivityDetails = {
      completed: taskDetails.completed || false,
      dueDate: taskDetails.dueDate
    };

    return await this.createActivity({
      companyId,
      userId,
      contactId: taskDetails.contactId,
      dealId: taskDetails.dealId,
      type: 'task',
      title: taskDetails.title,
      description: taskDetails.description,
      date: new Date(),
      details
    });
  }

  async logFileActivity(
    companyId: string,
    userId: string,
    fileDetails: {
      fileName: string;
      fileUrl: string;
      fileSize: number;
      contactId?: string;
      dealId?: string;
    }
  ): Promise<Activity & { id: string }> {
    const title = `File uploaded: ${fileDetails.fileName}`;
    const details: FileActivityDetails = {
      fileName: fileDetails.fileName,
      fileUrl: fileDetails.fileUrl,
      fileSize: fileDetails.fileSize
    };
    
    return await this.createActivity({
      companyId,
      userId,
      contactId: fileDetails.contactId,
      dealId: fileDetails.dealId,
      type: 'file',
      title,
      description: `File uploaded ${fileDetails.fileName}`,
      date: new Date(),
      details
    });
  }

  // ====================
  // ACTIVITY FEED & TIMELINE
  // ====================

  async getContactTimeline(contactId: string, limit: number = 50): Promise<Activity[]> {
    return await this.getActivities('', {
      contactId,
      limit
    });
  }

  async getDealTimeline(dealId: string, limit: number = 50): Promise<Activity[]> {
    return await this.getActivities('', {
      dealId,
      limit
    });
  }

  async getUserActivityFeed(
    companyId: string,
    userId: string,
    options?: {
      days?: number;
      limit?: number;
    }
  ): Promise<Activity[]> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - (options?.days || 7));

    return await this.getActivities(companyId, {
      userId,
      startDate,
      limit: options?.limit || 50
    });
  }

  async getCompanyActivityFeed(
    companyId: string,
    options?: {
      days?: number;
      limit?: number;
      types?: Activity['type'][];
    }
  ): Promise<Activity[]> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - (options?.days || 7));

    const activities = await this.getActivities(companyId, {
      startDate,
      limit: options?.limit || 100
    });

    // Filter by types if specified
    if (options?.types && options.types.length > 0) {
      return activities.filter(activity => options.types!.includes(activity.type));
    }

    return activities;
  }

  // ====================
  // ACTIVITY ANALYTICS
  // ====================

  async getActivityStats(
    companyId: string,
    startDate: Date,
    endDate: Date
  ): Promise<{
    totalActivities: number;
    byType: Record<string, number>;
    byUser: Record<string, number>;
    dailyAverage: number;
  }> {
    const activities = await this.getActivities(companyId, {
      startDate,
      endDate
    });

    const byType: Record<string, number> = {};
    const byUser: Record<string, number> = {};
    const daysBetween = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));

    activities.forEach(activity => {
      // Count by type
      byType[activity.type] = (byType[activity.type] || 0) + 1;

      // Count by user
      byUser[activity.userId] = (byUser[activity.userId] || 0) + 1;
    });

    return {
      totalActivities: activities.length,
      byType,
      byUser,
      dailyAverage: daysBetween > 0 ? activities.length / daysBetween : 0
    };
  }

  async getUserEngagementStats(
    companyId: string,
    userId: string,
    startDate: Date,
    endDate: Date
  ): Promise<{
    totalActivities: number;
    byType: Record<string, number>;
    dailyAverage: number;
    lastActivity?: Date;
  }> {
    const activities = await this.getActivities(companyId, {
      userId,
      startDate,
      endDate
    });

    const byType: Record<string, number> = {};
    const daysBetween = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));

    activities.forEach(activity => {
      byType[activity.type] = (byType[activity.type] || 0) + 1;
    });

    const sortedActivities = activities
      .map(activity => ({
        ...activity,
        date: convertToDate(activity.date)
      }))
      .sort((a, b) => b.date.getTime() - a.date.getTime());

    return {
      totalActivities: activities.length,
      byType,
      dailyAverage: daysBetween > 0 ? activities.length / daysBetween : 0,
      lastActivity: sortedActivities.length > 0 ? sortedActivities[0].date : undefined
    };
  }

  // ====================
  // FOLLOW-UP MANAGEMENT
  // ====================

  async scheduleFollowUp(
    companyId: string,
    userId: string,
    followUpDetails: {
      title: string;
      contactId?: string;
      dealId?: string;
      dueDate: Date;
      type: 'call' | 'meeting' | 'email' | 'task';
      notes?: string;
    }
  ): Promise<Activity & { id: string }> {
    const details: TaskActivityDetails = {
      completed: false,
      dueDate: followUpDetails.dueDate
    };

    const activityType = followUpDetails.type === 'task' ? 'task' : followUpDetails.type;
    
    return await this.createActivity({
      companyId,
      userId,
      contactId: followUpDetails.contactId,
      dealId: followUpDetails.dealId,
      type: activityType as Activity['type'],
      title: `Follow-up: ${followUpDetails.title}`,
      description: followUpDetails.notes,
      date: followUpDetails.dueDate,
      details
    });
  }

  async getUpcomingFollowUps(
    companyId: string,
    userId?: string,
    limit: number = 20
  ): Promise<Activity[]> {
    const activities = await this.getActivities(companyId, {
      userId,
      limit: 200 // Get more to filter
    });

    const now = new Date();

    return activities
      .filter(activity => {
        if (activity.type !== 'task') return false;
        
        const details = activity.details as TaskActivityDetails;
        if (!details.dueDate) return false;
        
        const dueDate = convertToDate(details.dueDate);
        const completed = details.completed || false;
        
        return dueDate > now && !completed;
      })
      .sort((a, b) => {
        const aDetails = a.details as TaskActivityDetails;
        const bDetails = b.details as TaskActivityDetails;
        const aDueDate = aDetails.dueDate ? convertToDate(aDetails.dueDate).getTime() : 0;
        const bDueDate = bDetails.dueDate ? convertToDate(bDetails.dueDate).getTime() : 0;
        return aDueDate - bDueDate;
      })
      .slice(0, limit);
  }

  async markFollowUpComplete(activityId: string): Promise<void> {
    const activity = await this.getActivity(activityId);
    if (!activity || activity.type !== 'task') return;

    const details = activity.details as TaskActivityDetails;
    
    await this.updateActivity(activityId, {
      details: {
        ...details,
        completed: true
      }
    });
  }

  // ====================
  // SEARCH & FILTERING
  // ====================

  async searchActivities(
    companyId: string,
    searchTerm: string,
    options?: {
      types?: Activity['type'][];
      startDate?: Date;
      endDate?: Date;
      limit?: number;
    }
  ): Promise<Activity[]> {
    const activities = await this.getActivities(companyId, {
      startDate: options?.startDate,
      endDate: options?.endDate,
      limit: options?.limit || 100
    });

    const searchLower = searchTerm.toLowerCase();

    let filteredActivities = activities.filter(activity => {
      const description = activity.description || '';
      const details = activity.details as any;
      const subject = details.subject || '';
      
      return activity.title.toLowerCase().includes(searchLower) ||
        description.toLowerCase().includes(searchLower) ||
        subject.toLowerCase().includes(searchLower);
    });

    // Filter by types if specified
    if (options?.types && options.types.length > 0) {
      filteredActivities = filteredActivities.filter(activity => 
        options.types!.includes(activity.type)
      );
    }

    return filteredActivities;
  }
}

// ====================
// EXPORT SINGLETON INSTANCE
// ====================

export const activityService = ActivityService.getInstance();
export default activityService;