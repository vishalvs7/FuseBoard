'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { userService, companyService, contactService, campaignService, dealService, activityService, firestoreService } from '@/lib/services';
import StatsCard from '@/components/ui/StatsCard';
import type { UserProfile, Company, Activity, Contact, Campaign, Deal } from '@/types';
import { 
  Users, 
  Mail, 
  TrendingUp, 
  DollarSign,
  Calendar,
  Activity as ActivityIcon,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

// Define proper types for our state
interface DashboardStats {
  totalContacts: number;
  activeCampaigns: number;
  openDeals: number;
  pipelineValue: number;
  monthlyRevenue: number;
  dealWinRate: number;
}

interface QuickStat {
  title: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down';
  icon: React.ReactNode;
}

interface DashboardData {
  company: Company | null;
  stats: DashboardStats;
  recentActivities: Activity[];
  upcomingFollowUps: Activity[];
  quickStats: QuickStat[];
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    company: null,
    stats: {
      totalContacts: 0,
      activeCampaigns: 0,
      openDeals: 0,
      pipelineValue: 0,
      monthlyRevenue: 0,
      dealWinRate: 0
    },
    recentActivities: [],
    upcomingFollowUps: [],
    quickStats: []
  });

  useEffect(() => {
    if (!user) {
      console.log('❌ No user found');
      return;
    }

    const loadDashboardData = async () => {
      try {
        console.log('🚀 Starting dashboard data load...');
        setLoading(true);
        
        // 1. Find user profile by email
        console.log('🔍 Step 1: Looking for profile for user:', {
          uid: user.uid,
          email: user.email
        });

        const allUserProfiles = await firestoreService.getAll<UserProfile>('users');
        console.log('✅ Got user profiles:', allUserProfiles);

        const profile = allUserProfiles.find(userProfile => userProfile.email === user.email);

        if (!profile) {
          setError(`User profile not found for email: ${user.email}`);
          console.log('❌ No profile found for email:', user.email);
          return;
        }

        console.log('✅ Step 1: Found profile:', {
          id: profile.id,
          email: profile.email,
          companyId: profile.companyId
        });

        // 2. Get company data
        console.log('🔍 Step 2: Getting company:', profile.companyId);
        const company = await companyService.getCompany(profile.companyId);
        if (!company) {
          setError('Company not found');
          console.log('❌ Company not found for ID:', profile.companyId);
          return;
        }
        console.log('✅ Step 2: Found company:', company.name);

        // 3. Get contacts - WITH SAFETY CHECK
        console.log('🔍 Step 3: Getting contacts for company:', company.id);
        let contacts: Contact[] = [];
        try {
          const contactsResponse = await contactService.getContactsByCompany(company.id, { limit: 1000 });
          contacts = contactsResponse.items || [];
          console.log('✅ Step 3: Got contacts:', contacts.length);
        } catch (contactError: any) {
          console.log('⚠️ Contacts error, using empty array:', contactError.message);
          contacts = [];
        }
        
        // 4. Get campaigns - WITH SAFETY CHECK
        console.log('🔍 Step 4: Getting campaigns');
        let campaigns: Campaign[] = [];
        try {
          campaigns = await campaignService.getCampaignsByCompany(company.id) || [];
          console.log('✅ Step 4: Got campaigns:', campaigns.length);
        } catch (campaignError: any) {
          console.log('⚠️ Campaigns error, using empty array:', campaignError.message);
          campaigns = [];
        }
        
        // 5. Get deals - WITH SAFETY CHECK
        console.log('🔍 Step 5: Getting deals');
        let deals: Deal[] = [];
        try {
          deals = await dealService.getDealsByCompany(company.id) || [];
          console.log('✅ Step 5: Got deals:', deals.length);
        } catch (dealError: any) {
          console.log('⚠️ Deals error, using empty array:', dealError.message);
          deals = [];
        }

        // 6. Get recent activities - WITH SAFETY CHECK (DISABLED IF ERROR)
        console.log('🔍 Step 6: Getting recent activities');
        let recentActivities: Activity[] = [];
        try {
          recentActivities = await activityService.getCompanyActivityFeed(
            company.id,
            { days: 7, limit: 5 }
          ) || [];
          console.log('✅ Step 6: Got activities:', recentActivities.length);
        } catch (activityError: any) {
          console.log('⚠️ Activities error, using empty array:', activityError.message);
          recentActivities = [];
        }

        // 7. Get upcoming follow-ups - WITH SAFETY CHECK (DISABLED IF ERROR)
        console.log('🔍 Step 7: Getting upcoming follow-ups');
        let upcomingFollowUps: Activity[] = [];
        try {
          upcomingFollowUps = await activityService.getUpcomingFollowUps(
            company.id,
            user.uid,
            5
          ) || [];
          console.log('✅ Step 7: Got follow-ups:', upcomingFollowUps.length);
        } catch (followUpError: any) {
          console.log('⚠️ Follow-ups error, using empty array:', followUpError.message);
          upcomingFollowUps = [];
        }
        
        // 8. Calculate stats with safety checks
        console.log('🔍 Step 8: Calculating stats');
        const wonDeals = deals.filter(d => d.stage === 'closed_won');
        const lostDeals = deals.filter(d => d.stage === 'closed_lost');
        const dealWinRate = wonDeals.length + lostDeals.length > 0 
          ? (wonDeals.length / (wonDeals.length + lostDeals.length)) * 100 
          : 0;

        const openDeals = deals.filter(d => !d.stage?.includes?.('closed'));
        const pipelineValue = openDeals.reduce((sum, deal) => sum + (deal.amount || 0), 0);

        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        const recentWonDeals = wonDeals.filter(d => {
          if (!d.actualClose) return false;
          try {
            const closeDate = d.actualClose instanceof Date ? d.actualClose : new Date((d.actualClose as any).seconds * 1000);
            return closeDate >= monthAgo;
          } catch {
            return false;
          }
        });
        const monthlyRevenue = recentWonDeals.reduce((sum, deal) => sum + (deal.amount || 0), 0);

        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        const newContactsCount = contacts.filter(c => {
          if (!c.createdAt) return false;
          try {
            const createdDate = c.createdAt instanceof Date ? c.createdAt : new Date((c.createdAt as any).seconds * 1000);
            return createdDate >= weekAgo;
          } catch {
            return false;
          }
        }).length;

        const emailCampaigns = campaigns.filter(c => c.type === 'email');
        const averageOpenRate = emailCampaigns.length > 0 
          ? emailCampaigns.reduce((sum, c) => sum + (c.stats?.openRate || 0), 0) / emailCampaigns.length 
          : 0;

        const averageDealSize = deals.length > 0 
          ? Math.round(deals.reduce((sum, d) => sum + (d.amount || 0), 0) / deals.length)
          : 0;

        const companyStats = company.stats || {
          totalContacts: 0,
          activeCampaigns: 0,
          openDeals: 0,
          monthlyRevenue: 0,
          pipelineValue: 0
        };

        console.log('✅ Step 8: Stats calculated');
        console.log({
          totalContacts: contacts.length,
          activeCampaigns: campaigns.filter(c => c.status === 'active').length,
          openDeals: openDeals.length,
          pipelineValue,
          monthlyRevenue,
          dealWinRate
        });

        setDashboardData({
          company,
          stats: {
            totalContacts: companyStats.totalContacts || contacts.length,
            activeCampaigns: companyStats.activeCampaigns || campaigns.filter(c => c.status === 'active').length,
            openDeals: companyStats.openDeals || openDeals.length,
            pipelineValue: companyStats.pipelineValue || pipelineValue,
            monthlyRevenue: companyStats.monthlyRevenue || monthlyRevenue,
            dealWinRate
          },
          recentActivities: recentActivities.slice(0, 5),
          upcomingFollowUps: upcomingFollowUps.slice(0, 5),
          quickStats: [
            {
              title: 'New Contacts',
              value: newContactsCount,
              change: '+12%',
              trend: 'up' as const,
              icon: <Users className="h-5 w-5" />
            },
            {
              title: 'Email Open Rate',
              value: `${averageOpenRate.toFixed(1)}%`,
              change: '+5.2%',
              trend: 'up' as const,
              icon: <Mail className="h-5 w-5" />
            },
            {
              title: 'Pipeline Growth',
              value: '24%',
              change: '+8.3%',
              trend: 'up' as const,
              icon: <TrendingUp className="h-5 w-5" />
            },
            {
              title: 'Avg Deal Size',
              value: `$${averageDealSize.toLocaleString()}`,
              change: '+15%',
              trend: 'up' as const,
              icon: <DollarSign className="h-5 w-5" />
            }
          ]
        });

        console.log('🎉 Dashboard data loaded successfully!');
      } catch (err: any) {
        console.error('❌ Error loading dashboard data:', err);
        console.error('❌ Error details:', {
          message: err.message,
          code: err.code,
          stack: err.stack
        });
        setError(`Failed to load dashboard data: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-red-400 mb-2">Error Loading Dashboard</h3>
        <p className="text-red-300 mb-4">{error}</p>
        <p className="text-sm text-gray-400">
          Check browser console (F12 → Console) for detailed error information.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome back{dashboardData.company ? ` to ${dashboardData.company.name}` : ''}!
        </h1>
        <p className="text-gray-400">
          Here's what's happening with your marketing and sales today.
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatsCard
          title="Total Contacts"
          value={dashboardData.stats.totalContacts.toLocaleString()}
          icon={<Users className="h-6 w-6" />}
        />
        <StatsCard
          title="Active Campaigns"
          value={dashboardData.stats.activeCampaigns.toString()}
          icon={<Mail className="h-6 w-6" />}
        />
        <StatsCard
          title="Open Deals"
          value={dashboardData.stats.openDeals.toString()}
          icon={<TrendingUp className="h-6 w-6" />}
        />
        <StatsCard
          title="Pipeline Value"
          value={`$${dashboardData.stats.pipelineValue.toLocaleString()}`}
          icon={<DollarSign className="h-6 w-6" />}
        />
        <StatsCard
          title="Monthly Revenue"
          value={`$${dashboardData.stats.monthlyRevenue.toLocaleString()}`}
          icon={<DollarSign className="h-6 w-6" />}
        />
        <StatsCard
          title="Deal Win Rate"
          value={`${dashboardData.stats.dealWinRate.toFixed(1)}%`}
          icon={<TrendingUp className="h-6 w-6" />}
        />
      </div>

      {/* Quick Stats & Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Stats */}
        <div className="lg:col-span-2">
          <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/50">
            <h2 className="text-xl font-semibold text-white mb-6">Performance Overview</h2>
            <div className="grid grid-cols-2 gap-4">
              {dashboardData.quickStats.map((stat, index) => (
                <div key={index} className="bg-gray-800/50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-2 bg-gray-700/50 rounded-lg">
                      <div className="text-orange-500">{stat.icon}</div>
                    </div>
                    <span className={`text-sm font-medium flex items-center ${
                      stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {stat.trend === 'up' ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.title}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="mt-6 bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/50">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Recent Activity</h2>
              <button className="text-sm text-orange-500 hover:text-orange-400">
                View all
              </button>
            </div>
            <div className="space-y-4">
              {dashboardData.recentActivities.length > 0 ? (
                dashboardData.recentActivities.map((activity, index) => {
                  let activityDate: Date;
                  try {
                    activityDate = activity.date instanceof Date 
                      ? activity.date 
                      : new Date((activity.date as any).seconds * 1000);
                  } catch {
                    activityDate = new Date();
                  }
                  
                  return (
                    <div key={index} className="flex items-center p-3 hover:bg-gray-800/50 rounded-lg transition-colors">
                      <div className="p-2 bg-gray-700/50 rounded-lg mr-4">
                        <ActivityIcon className="h-4 w-4 text-orange-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-medium">{activity.title}</p>
                        <p className="text-sm text-gray-400">
                          {activity.description || 'No description'}
                        </p>
                      </div>
                      <div className="text-sm text-gray-500">
                        {activityDate.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-400 text-center py-4">No recent activity</p>
              )}
            </div>
          </div>
        </div>

        {/* Upcoming Follow-ups */}
        <div>
          <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/50">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Upcoming Follow-ups</h2>
              <Calendar className="h-5 w-5 text-orange-500" />
            </div>
            <div className="space-y-4">
              {dashboardData.upcomingFollowUps.length > 0 ? (
                dashboardData.upcomingFollowUps.map((followUp, index) => {
                  const details = followUp.details as any;
                  let dueDate: Date | null = null;
                  try {
                    dueDate = details.dueDate instanceof Date 
                      ? details.dueDate 
                      : details.dueDate 
                        ? new Date((details.dueDate as any).seconds * 1000)
                        : null;
                  } catch {
                    dueDate = null;
                  }
                  
                  return (
                    <div key={index} className="p-4 bg-gray-800/50 rounded-xl">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-white">{followUp.title}</h3>
                        <span className="text-xs px-2 py-1 bg-orange-500/20 text-orange-400 rounded-full">
                          {followUp.type}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 mb-3">
                        {followUp.description || 'No description'}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">
                          {dueDate ? dueDate.toLocaleDateString() : 'No date'}
                        </span>
                        <button className="text-orange-500 hover:text-orange-400">
                          Complete
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-400 text-center py-4">No upcoming follow-ups</p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-6 bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/50">
            <h2 className="text-xl font-semibold text-white mb-6">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full text-left p-3 bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 rounded-xl transition-colors">
                + Create New Campaign
              </button>
              <button className="w-full text-left p-3 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-xl transition-colors">
                + Add New Contact
              </button>
              <button className="w-full text-left p-3 bg-green-500/10 hover:bg-green-500/20 text-green-400 rounded-xl transition-colors">
                + Create New Deal
              </button>
              <button className="w-full text-left p-3 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 rounded-xl transition-colors">
                📊 Generate Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}