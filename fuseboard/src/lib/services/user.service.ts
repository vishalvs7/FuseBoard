import { firestoreService } from './firestore.service';
import type { UserProfile, Company } from '@/types';
import { auth } from '@/lib/firebase/config';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';

class UserService {
  private static instance: UserService;

  private constructor() {}

  static getInstance(): UserService {
    if (!UserService.instance) {
      UserService.instance = new UserService();
    }
    return UserService.instance;
  }

  // ====================
  // AUTHENTICATION
  // ====================

  async register(email: string, password: string, name: string): Promise<{ user: any; profile: UserProfile; company: Company }> {
    try {
      // 1. Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2. Create company for the user
      const companyData = {
        name: `${name}'s Company`,
        ownerId: user.uid,
        memberIds: [user.uid],
        settings: {
          currency: 'USD',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          dateFormat: 'MM/DD/YYYY'
        },
        subscription: {
          plan: 'free' as const,
          status: 'active' as const,
          periodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
        },
        stats: {
          totalContacts: 0,
          activeCampaigns: 0,
          openDeals: 0,
          monthlyRevenue: 0
        }
      };

      const company = await firestoreService.create<Company>('companies', companyData);

      // 3. Create user profile
      const profileData: Omit<UserProfile, 'id' | 'createdAt' | 'updatedAt'> = {
        email,
        name,
        companyId: company.id,
        role: 'owner',
        lastActive: new Date(),
        settings: {
          emailNotifications: true,
          darkMode: true,
          language: 'en'
        }
      };

      const profile = await firestoreService.create<UserProfile>('users', profileData);

      return { user, profile, company };
    } catch (error) {
      console.error('Error during registration:', error);
      throw error;
    }
  }

  async login(email: string, password: string) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Update last active timestamp
      await this.updateLastActive(userCredential.user.uid);
      
      return userCredential.user;
    } catch (error) {
      console.error('Error during login:', error);
      throw error;
    }
  }

  async logout() {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error during logout:', error);
      throw error;
    }
  }

  // ====================
  // PROFILE MANAGEMENT
  // ====================

  async getProfile(userId: string): Promise<UserProfile | null> {
    return await firestoreService.getDoc<UserProfile>('users', userId);
  }

  async updateProfile(userId: string, updates: Partial<UserProfile>): Promise<void> {
    await firestoreService.update('users', userId, updates);
  }

  async updateLastActive(userId: string): Promise<void> {
    await firestoreService.update('users', userId, {
      lastActive: new Date()
    });
  }

  // ====================
  // COMPANY MANAGEMENT
  // ====================

  async getCompany(companyId: string): Promise<Company | null> {
    return await firestoreService.getDoc<Company>('companies', companyId);
  }

  async updateCompany(companyId: string, updates: Partial<Company>): Promise<void> {
    await firestoreService.update('companies', companyId, updates);
  }

  async getCompanyMembers(companyId: string): Promise<UserProfile[]> {
    return await firestoreService.getAll<UserProfile>('users', {
      where: [['companyId', '==', companyId]]
    });
  }

  async inviteMember(companyId: string, email: string, role: UserProfile['role']): Promise<void> {
    // This would typically send an email invitation
    // For now, we'll just log it
    console.log(`Inviting ${email} to company ${companyId} as ${role}`);
    
    // In a real implementation, you would:
    // 1. Send invitation email
    // 2. Store pending invitation in database
    // 3. Create user when they accept
  }

  // ====================
  // TEAM MANAGEMENT
  // ====================

  async getUserCompanies(userId: string): Promise<Company[]> {
    const profile = await this.getProfile(userId);
    if (!profile) return [];

    return await firestoreService.getAll<Company>('companies', {
      where: [['memberIds', 'array-contains', userId]]
    });
  }

  async isUserInCompany(userId: string, companyId: string): Promise<boolean> {
    const profile = await this.getProfile(userId);
    return profile?.companyId === companyId;
  }

  async hasPermission(userId: string, requiredRole: UserProfile['role']): Promise<boolean> {
    const profile = await this.getProfile(userId);
    if (!profile) return false;

    const roleHierarchy = {
      owner: 3,
      admin: 2,
      member: 1
    };

    return roleHierarchy[profile.role] >= roleHierarchy[requiredRole];
  }
}

// ====================
// EXPORT SINGLETON INSTANCE
// ====================

export const userService = UserService.getInstance();
export default userService;