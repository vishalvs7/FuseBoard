// /src/app/dashboard/marketing/analytics/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { campaignService } from '@/lib/services/campaign.service';
import { contactService } from '@/lib/services/contact.service';
import type { Campaign, Contact } from '@/types';
import { 
  TrendingUp, 
  Users, 
  Mail, 
  DollarSign,
  MousePointer,
  Clock,
  BarChart3,
  Download,
  Calendar,
  Filter,
  Eye,
  Target
} from 'lucide-react';

// Time periods for filtering
const TIME_PERIODS = [
  { id: '7d', name: 'Last 7 Days' },
  { id: '30d', name: 'Last 30 Days' },
  { id: '90d', name: 'Last Quarter' },
  { id: '1y', name: 'Last Year' },
  { id: 'all', name: 'All Time' }
];

// Mock chart data (will replace with real data)
const generateChartData = (period: string) => {
  const baseData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    opens: [320, 450, 380, 510, 490, 600, 550],
    clicks: [45, 68, 52, 78, 65, 92, 84],
    conversions: [12, 18, 14, 22, 19, 28, 24]
  };
  
  if (period === '30d') {
    return {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      opens: [1800, 2200, 2400, 2100],
      clicks: [240, 310, 350, 280],
      conversions: [65, 85, 95, 75]
    };
  }
  
  return baseData;
};

export default function AnalyticsPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [period, setPeriod] = useState('30d');
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [chartData, setChartData] = useState(generateChartData('30d'));

  useEffect(() => {
    if (!user) return;

    const loadAnalyticsData = async () => {
      try {
        setLoading(true);
        setError('');
        
        // Get company ID
        const companyId = (user as any).companyId;
        
        if (!companyId) {
          setError('Company ID not found. Please complete your profile.');
          setLoading(false);
          return;
        }

        // Load campaigns
        const allCampaigns = await campaignService.getCampaignsByCompany(companyId);
        setCampaigns(allCampaigns || []);
        
        // Load contacts
        const contactsResponse = await contactService.getContactsByCompany(companyId, { limit: 1000 });
        setContacts(contactsResponse.items || []);
        
        // Update chart data based on period
        setChartData(generateChartData(period));
        
      } catch (err: any) {
        console.error('Error loading analytics data:', err);
        setError(`Failed to load analytics: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    loadAnalyticsData();
  }, [user, period]);

  // Calculate metrics from real data
  const calculateMetrics = () => {
    const totalCampaigns = campaigns.length;
    const activeCampaigns = campaigns.filter(c => c.status === 'active').length;
    
    // Campaign performance
    const totalSent = campaigns.reduce((sum, c) => sum + (c.stats?.sent || 0), 0);
    const totalOpens = campaigns.reduce((sum, c) => sum + (c.stats?.opens || 0), 0);
    const totalClicks = campaigns.reduce((sum, c) => sum + (c.stats?.clicks || 0), 0);
    
    const avgOpenRate = campaigns.length > 0 
      ? campaigns.reduce((sum, c) => sum + (c.stats?.openRate || 0), 0) / campaigns.length 
      : 0;
    
    const avgClickRate = campaigns.length > 0 
      ? campaigns.reduce((sum, c) => sum + (c.stats?.clickRate || 0), 0) / campaigns.length 
      : 0;
    
    // Contact metrics
    const totalContacts = contacts.length;
    const newContactsLast30d = contacts.filter(c => {
      if (!c.createdAt) return false;
      try {
        const createdDate = c.createdAt instanceof Date ? c.createdAt : new Date((c.createdAt as any).seconds * 1000);
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        return createdDate >= thirtyDaysAgo;
      } catch {
        return false;
      }
    }).length;
    
    // High-value contacts (score > 70)
    const highValueContacts = contacts.filter(c => c.marketing?.score || 0 > 70).length;
    
    return {
      totalCampaigns,
      activeCampaigns,
      totalSent,
      totalOpens,
      totalClicks,
      avgOpenRate,
      avgClickRate,
      totalContacts,
      newContactsLast30d,
      highValueContacts,
      engagementRate: totalSent > 0 ? (totalOpens / totalSent) * 100 : 0
    };
  };

  const metrics = calculateMetrics();

  // Top performing campaigns
  const topCampaigns = [...campaigns]
    .sort((a, b) => (b.stats?.openRate || 0) - (a.stats?.openRate || 0))
    .slice(0, 5);

  // Contact sources breakdown
  const contactSources = contacts.reduce((acc, contact) => {
    const source = contact.source || 'unknown';
    acc[source] = (acc[source] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Marketing Analytics</h1>
          <p className="text-gray-400 mt-2">
            Track performance, engagement, and ROI across all campaigns
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-gray-400" />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            >
              {TIME_PERIODS.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Campaigns</p>
              <p className="text-2xl font-bold text-white mt-1">{metrics.totalCampaigns}</p>
              <p className="text-xs text-green-400 mt-1 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                {metrics.activeCampaigns} active
              </p>
            </div>
            <div className="p-3 bg-orange-500/10 rounded-xl">
              <BarChart3 className="h-6 w-6 text-orange-500" />
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Avg Open Rate</p>
              <p className="text-2xl font-bold text-white mt-1">{metrics.avgOpenRate.toFixed(1)}%</p>
              <p className="text-xs text-gray-400 mt-1">Industry avg: 21.5%</p>
            </div>
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <Eye className="h-6 w-6 text-blue-500" />
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Avg Click Rate</p>
              <p className="text-2xl font-bold text-white mt-1">{metrics.avgClickRate.toFixed(1)}%</p>
              <p className="text-xs text-gray-400 mt-1">Industry avg: 2.3%</p>
            </div>
            <div className="p-3 bg-green-500/10 rounded-xl">
              <MousePointer className="h-6 w-6 text-green-500" />
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Engagement Rate</p>
              <p className="text-2xl font-bold text-white mt-1">{metrics.engagementRate.toFixed(1)}%</p>
              <p className="text-xs text-gray-400 mt-1">Last {period}</p>
            </div>
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <Target className="h-6 w-6 text-purple-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts & Detailed Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Engagement Chart */}
        <div className="lg:col-span-2">
          <Card className="p-6 h-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Engagement Trends</h2>
              <div className="flex items-center gap-2 text-sm">
                <div className="flex items-center">
                  <div className="h-2 w-4 bg-blue-500 rounded mr-2" />
                  <span className="text-gray-400">Opens</span>
                </div>
                <div className="flex items-center">
                  <div className="h-2 w-4 bg-green-500 rounded mr-2" />
                  <span className="text-gray-400">Clicks</span>
                </div>
                <div className="flex items-center">
                  <div className="h-2 w-4 bg-orange-500 rounded mr-2" />
                  <span className="text-gray-400">Conversions</span>
                </div>
              </div>
            </div>
            
            {/* Simple Bar Chart */}
            <div className="h-64 flex items-end justify-between pt-8">
              {chartData.labels.map((label, index) => (
                <div key={label} className="flex flex-col items-center flex-1 mx-1">
                  <div className="text-xs text-gray-500 mb-2">{label}</div>
                  <div className="flex items-end w-full justify-center space-x-1">
                    <div 
                      className="w-1/3 bg-blue-500 rounded-t"
                      style={{ height: `${(chartData.opens[index] / Math.max(...chartData.opens)) * 60}%` }}
                    />
                    <div 
                      className="w-1/3 bg-green-500 rounded-t"
                      style={{ height: `${(chartData.clicks[index] / Math.max(...chartData.clicks)) * 60}%` }}
                    />
                    <div 
                      className="w-1/3 bg-orange-500 rounded-t"
                      style={{ height: `${(chartData.conversions[index] / Math.max(...chartData.conversions)) * 60}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-400 mt-2 text-center">
                    {chartData.opens[index].toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Contact Metrics */}
        <div>
          <Card className="p-6 h-full">
            <h2 className="text-xl font-semibold text-white mb-6">Audience Insights</h2>
            
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">Total Contacts</span>
                  <span className="text-white font-semibold">{metrics.totalContacts.toLocaleString()}</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-orange-500 rounded-full"
                    style={{ width: '100%' }}
                  />
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">New (30d)</span>
                  <span className="text-white font-semibold">{metrics.newContactsLast30d}</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500 rounded-full"
                    style={{ width: `${Math.min(100, (metrics.newContactsLast30d / Math.max(1, metrics.totalContacts)) * 100)}%` }}
                  />
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">High Value</span>
                  <span className="text-white font-semibold">{metrics.highValueContacts}</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-500 rounded-full"
                    style={{ width: `${Math.min(100, (metrics.highValueContacts / Math.max(1, metrics.totalContacts)) * 100)}%` }}
                  />
                </div>
              </div>
              
              {/* Contact Sources */}
              <div className="pt-4 border-t border-gray-700/50">
                <h3 className="text-sm font-medium text-gray-300 mb-3">Contact Sources</h3>
                <div className="space-y-2">
                  {Object.entries(contactSources).map(([source, count]) => (
                    <div key={source} className="flex items-center justify-between">
                      <span className="text-sm text-gray-400 capitalize">{source}</span>
                      <span className="text-white">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Top Performing Campaigns */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Top Performing Campaigns</h2>
          <Button variant="ghost" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/30">
              <tr>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Campaign</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Open Rate</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Click Rate</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Sent</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {topCampaigns.length > 0 ? (
                topCampaigns.map((campaign) => (
                  <tr key={campaign.id} className="hover:bg-gray-800/30 transition-colors">
                    <td className="py-4 px-6">
                      <div className="font-medium text-white">{campaign.name}</div>
                      <div className="text-sm text-gray-400">
                        {campaign.type.charAt(0).toUpperCase() + campaign.type.slice(1).replace('_', ' ')}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        campaign.status === 'active' ? 'bg-green-500/20 text-green-400' :
                        campaign.status === 'scheduled' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-lg font-semibold text-white">
                        {campaign.stats?.openRate?.toFixed(1) || 0}%
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-lg font-semibold text-white">
                        {campaign.stats?.clickRate?.toFixed(1) || 0}%
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-white">
                        {(campaign.stats?.sent || 0).toLocaleString()}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-orange-500 h-2 rounded-full"
                          style={{ 
                            width: `${Math.min(100, (
                              ((campaign.stats?.clicks || 0) / Math.max(1, campaign.stats?.sent || 1)) * 100
                            ))}%` 
                          }}
                        />
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        {((campaign.stats?.clicks || 0) / Math.max(1, campaign.stats?.sent || 1) * 100).toFixed(1)}%
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <div className="text-gray-400">
                      <Mail className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p className="text-lg mb-2">No campaigns yet</p>
                      <p className="text-sm">Create your first campaign to see performance data</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center mb-4">
            <div className="p-2 bg-blue-500/10 rounded-lg mr-3">
              <Mail className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Email Performance</h3>
              <p className="text-sm text-gray-400">Last {period}</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Total Sent</span>
              <span className="text-white">{metrics.totalSent.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Total Opens</span>
              <span className="text-white">{metrics.totalOpens.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Total Clicks</span>
              <span className="text-white">{metrics.totalClicks.toLocaleString()}</span>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center mb-4">
            <div className="p-2 bg-green-500/10 rounded-lg mr-3">
              <Users className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Audience Growth</h3>
              <p className="text-sm text-gray-400">Last {period}</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">New Contacts</span>
              <span className="text-white">+{metrics.newContactsLast30d}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Growth Rate</span>
              <span className="text-white">
                {metrics.totalContacts > 0 
                  ? ((metrics.newContactsLast30d / metrics.totalContacts) * 100).toFixed(1)
                  : '0'
                }%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">High Value</span>
              <span className="text-white">{metrics.highValueContacts}</span>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center mb-4">
            <div className="p-2 bg-purple-500/10 rounded-lg mr-3">
              <TrendingUp className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <h3 className="font-semibold text-white">ROI Insights</h3>
              <p className="text-sm text-gray-400">Estimated</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Engagement Rate</span>
              <span className="text-white">{metrics.engagementRate.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Avg Campaign ROI</span>
              <span className="text-white">1:4.2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Best Channel</span>
              <span className="text-white capitalize">
                {topCampaigns.length > 0 ? topCampaigns[0].type.replace('_', ' ') : 'Email'}
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}