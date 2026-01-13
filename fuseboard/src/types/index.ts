// ====================
// CORE TYPES
// ====================

export interface Timestamp {
  seconds: number;
  nanoseconds: number;
}

// Helper type for Firestore timestamp conversion
export type FirestoreDate = Date | Timestamp;

// ====================
// ACTIVITY DETAILS TYPES
// ====================

export interface EmailActivityDetails {
  emailId?: string;
  subject?: string;
  opened?: boolean;
  clicked?: boolean;
}

export interface CallActivityDetails {
  participants?: string[];
  outcome?: string;
  duration?: number;
}

export interface MeetingActivityDetails extends CallActivityDetails {
  location?: string;
}

export interface TaskActivityDetails {
  completed?: boolean;
  dueDate?: FirestoreDate;
}

export interface FileActivityDetails {
  fileName?: string;
  fileUrl?: string;
  fileSize?: number;
}

export interface NoteActivityDetails {
  // Note type doesn't need additional details
}

export type ActivityDetails = 
  | EmailActivityDetails
  | CallActivityDetails
  | MeetingActivityDetails
  | TaskActivityDetails
  | FileActivityDetails
  | NoteActivityDetails;

// Update the Activity interface to use this union type
export interface Activity {
  id: string;
  companyId: string;
  type: 'email' | 'call' | 'meeting' | 'note' | 'task' | 'file';
  title: string;
  description?: string;
  
  // Relationships
  userId: string; // Who performed the activity
  contactId?: string;
  dealId?: string;
  campaignId?: string;
  
  // Timing
  date: FirestoreDate;
  duration?: number; // in minutes
  
  // Details based on type
  details: ActivityDetails;
  
  createdAt: FirestoreDate;
  updatedAt: FirestoreDate;
}

// ====================
// UPDATE OTHER INTERFACES TO USE FirestoreDate
// ====================

export interface UserProfile {
  id: string; // Matches Firebase Auth UID
  email: string;
  name: string;
  avatar?: string;
  companyId: string;
  role: 'owner' | 'admin' | 'member';
  department?: 'marketing' | 'sales' | 'management' | 'other';
  lastActive: FirestoreDate;
  settings: {
    emailNotifications: boolean;
    darkMode: boolean;
    language: string;
  };
  createdAt: FirestoreDate;
  updatedAt: FirestoreDate;
}

export interface Company {
  id: string;
  name: string;
  industry?: string;
  website?: string;
  logo?: string;
  ownerId: string;
  memberIds: string[];
  settings: {
    currency: string;
    timezone: string;
    dateFormat: string;
    brevoApiKey?: string;
    trackingScriptId?: string;
  };
  subscription: {
    plan: 'free' | 'starter' | 'pro' | 'enterprise';
    status: 'active' | 'canceled' | 'past_due';
    periodEnd: FirestoreDate;
  };
  stats: {
    totalContacts: number;
    activeCampaigns: number;
    openDeals: number;
    monthlyRevenue: number;
    pipelineValue: number; 
  };
  createdAt: FirestoreDate;
  updatedAt: FirestoreDate;
}

export interface Contact {
  id: string;
  companyId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  status: 'lead' | 'prospect' | 'customer' | 'inactive';
  source: 'website' | 'campaign' | 'manual' | 'import' | 'referral';
  tags: string[];
  location?: {
    city?: string;
    country?: string;
  };
  marketing: {
    subscribed: boolean;
    lastEmailSent?: FirestoreDate;
    lastEmailOpened?: FirestoreDate;
    lastEmailClicked?: FirestoreDate;
    totalEmailsSent: number;
    totalOpens: number;
    totalClicks: number;
    score: number; // Lead score 0-100
  };
  sales: {
    ownerId?: string;
    lastContact?: FirestoreDate;
    nextFollowUp?: FirestoreDate;
    dealIds: string[];
  };
  notes?: string;
  customFields: Record<string, any>;
  createdAt: FirestoreDate;
  updatedAt: FirestoreDate;
}

export interface Campaign {
  id: string;
  companyId: string;
  name: string;
  type: 'email' | 'social' | 'ads' | 'newsletter';
  status: 'draft' | 'scheduled' | 'active' | 'completed' | 'paused';
  brevoCampaignId?: string;
  
  // Campaign details
  subject?: string;
  previewText?: string;
  sender: {
    name: string;
    email: string;
  };
  recipients: {
    listIds: string[];
    segmentIds: string[];
    total: number;
  };
  
  // Scheduling
  scheduledAt?: FirestoreDate;
  sentAt?: FirestoreDate;
  completedAt?: FirestoreDate;
  
  // Stats - FIXED: removed duplicate 'complaints'
  stats: {
    sent: number;
    delivered: number;
    opened: number;
    clicked: number;
    bounced: number;
    unsubscribed: number;
    complaints: number;
    uniqueOpens: number;
    uniqueClicks: number;
    openRate: number;
    clickRate: number;
  };
  
  // Content
  content?: {
    html?: string;
    text?: string;
    url?: string;
  };
  
  // Tracking
  tracking: {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    utmTerm?: string;
    utmContent?: string;
  };
  
  createdAt: FirestoreDate;
  updatedAt: FirestoreDate;
}

export interface Deal {
  id: string;
  companyId: string;
  title: string;
  amount: number;
  currency: string;
  stage: 'lead' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
  probability: number; // 0-100
  expectedClose: FirestoreDate;
  actualClose?: FirestoreDate;
  
  // Relationships
  contactId?: string;
  campaignId?: string;
  ownerId: string;
  
  // Details
  description?: string;
  tags: string[];
  source?: 'website' | 'referral' | 'campaign' | 'outbound' | 'partner';
  
  // Activity
  lastActivity?: FirestoreDate;
  nextFollowUp?: FirestoreDate;
  
  // Notes & Attachments
  notes?: string;
  attachmentUrls?: string[];
  
  // Custom fields
  customFields: Record<string, any>;
  
  createdAt: FirestoreDate;
  updatedAt: FirestoreDate;
}

// ====================
// API RESPONSE TYPES - ADD PaginatedResponse
// ====================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}