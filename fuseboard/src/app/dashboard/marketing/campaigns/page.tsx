// /src/app/dashboard/marketing/campaigns/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { campaignService } from '@/lib/services/campaign.service';
import type { Campaign } from '@/types';
import { 
  Calendar, 
  Mail, 
  Users, 
  TrendingUp, 
  MoreVertical,
  Filter,
  Search,
  Plus
} from 'lucide-react';
import Link from 'next/link';

export default function CampaignsPage() {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!user) return;

    const loadCampaigns = async () => {
      try {
        setLoading(true);
        setError('');
        
        // Get company ID from user or auth context
        // Assuming your user object has companyId
        const companyId = (user as any).companyId || user.companyId; // Type-safe fallback
        
        if (!companyId) {
          setError('Company ID not found. Please complete your profile.');
          setLoading(false);
          return;
        }

        // Get campaigns from your service
        const allCampaigns = await campaignService.getCampaignsByCompany(companyId);
        setCampaigns(allCampaigns || []);
        
      } catch (err: any) {
        console.error('Error loading campaigns:', err);
        setError(`Failed to load campaigns: ${err.message}`);
        setCampaigns([]);
      } finally {
        setLoading(false);
      }
    };

    loadCampaigns();
  }, [user]);

  // Filter campaigns based on status and search
  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
    
    // Safely check for description - it might not exist in your type
    const campaignDescription = (campaign as any).description || '';
    const matchesSearch = !searchQuery || 
      campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaignDescription.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesStatus && matchesSearch;
  });

  // Safe utility functions
  const formatCurrency = (amount?: number) => {
    if (!amount) return '$0';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getDaysRemaining = (endDate?: Date | string) => {
    if (!endDate) return null;
    
    try {
      const end = typeof endDate === 'string' ? new Date(endDate) : endDate;
      if (isNaN(end.getTime())) return null;
      
      const now = new Date();
      const diffTime = end.getTime() - now.getTime();
      const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return days > 0 ? days : 0;
    } catch {
      return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400';
      case 'scheduled': return 'bg-blue-500/20 text-blue-400';
      case 'completed': return 'bg-purple-500/20 text-purple-400';
      case 'draft': return 'bg-gray-500/20 text-gray-400';
      case 'paused': return 'bg-yellow-500/20 text-yellow-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getDateDisplay = (date?: Date | string) => {
    if (!date) return 'No date';
    
    try {
      const dateObj = typeof date === 'string' ? new Date(date) : date;
      if (isNaN(dateObj.getTime())) return 'Invalid date';
      
      return dateObj.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'Invalid date';
    }
  };

  // Calculate stats
  const stats = {
    total: campaigns.length,
    active: campaigns.filter(c => c.status === 'active').length,
    avgOpenRate: campaigns.length > 0 
      ? campaigns.reduce((sum, c) => sum + (c.stats?.openRate || 0), 0) / campaigns.length 
      : 0,
    totalSent: campaigns.reduce((sum, c) => sum + (c.stats?.sent || 0), 0)
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading campaigns...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Campaigns</h1>
          <p className="text-gray-400 mt-2">
            Manage your marketing campaigns and track their performance
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Link href="/dashboard/marketing/campaigns/new">
            <Button variant="primary" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Campaign
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-800/30 backdrop-blur-lg rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Campaigns</p>
              <p className="text-2xl font-bold text-white mt-1">{stats.total}</p>
            </div>
            <div className="p-2 bg-orange-500/10 rounded-lg">
              <Mail className="h-5 w-5 text-orange-500" />
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800/30 backdrop-blur-lg rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Active</p>
              <p className="text-2xl font-bold text-white mt-1">{stats.active}</p>
            </div>
            <div className="p-2 bg-green-500/10 rounded-lg">
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800/30 backdrop-blur-lg rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Avg Open Rate</p>
              <p className="text-2xl font-bold text-white mt-1">{stats.avgOpenRate.toFixed(1)}%</p>
            </div>
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Users className="h-5 w-5 text-blue-500" />
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800/30 backdrop-blur-lg rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Sent</p>
              <p className="text-2xl font-bold text-white mt-1">{stats.totalSent.toLocaleString()}</p>
            </div>
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Calendar className="h-5 w-5 text-purple-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Campaigns Table */}
      <Card className="overflow-hidden">
        <div className="p-6 border-b border-gray-700/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="search"
                placeholder="Search campaigns..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center gap-2 flex-wrap">
              {['all', 'active', 'scheduled', 'completed', 'draft', 'paused'].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    statusFilter === status
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/30">
              <tr>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Campaign Name</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Type</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Dates</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Performance</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {filteredCampaigns.length > 0 ? (
                filteredCampaigns.map((campaign) => {
                  const daysRemaining = getDaysRemaining((campaign as any).endDate);
                  const startDate = (campaign as any).startDate;
                  const endDate = (campaign as any).endDate;
                  const budget = (campaign as any).budget;
                  
                  return (
                    <tr key={campaign.id} className="hover:bg-gray-800/30 transition-colors">
                      <td className="py-4 px-6">
                        <div>
                          <div className="font-medium text-white">{campaign.name}</div>
                          {/* Safely access description - it might not exist */}
                          <div className="text-sm text-gray-400 mt-1">
                            {(campaign as any).description || 'No description available'}
                          </div>
                        </div>
                      </td>
                      
                      <td className="py-4 px-6">
                        <div>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                            {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                          </span>
                          {daysRemaining !== null && daysRemaining > 0 && (
                            <div className="text-xs text-gray-500 mt-1">
                              {daysRemaining} days left
                            </div>
                          )}
                        </div>
                      </td>
                      
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <div className="p-1.5 bg-gray-800/50 rounded mr-2">
                            <Mail className="h-5 w-5 text-gray-300" />
                          </div>
                          <span className="text-gray-300 capitalize">
                            {campaign.type.replace('_', ' ')}
                          </span>
                        </div>
                      </td>
                      
                      <td className="py-4 px-6">
                        <div className="space-y-1">
                          <div className="text-sm">
                            <span className="text-gray-400">Start: </span>
                            <span className="text-white">{getDateDisplay(startDate)}</span>
                          </div>
                          {endDate && (
                            <div className="text-sm">
                              <span className="text-gray-400">End: </span>
                              <span className="text-white">{getDateDisplay(endDate)}</span>
                            </div>
                          )}
                        </div>
                      </td>
                      
                      <td className="py-4 px-6">
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Open Rate:</span>
                            <span className="text-white">
                              {campaign.stats?.openRate?.toFixed(1) || 0}%
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Click Rate:</span>
                            <span className="text-white">
                              {campaign.stats?.clickRate?.toFixed(1) || 0}%
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Budget:</span>
                            <span className="text-white">{formatCurrency(budget)}</span>
                          </div>
                        </div>
                      </td>
                      
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <button className="p-1.5 hover:bg-gray-700/50 rounded-lg text-gray-400 hover:text-white transition-colors text-sm">
                            View
                          </button>
                          <button className="p-1.5 hover:bg-gray-700/50 rounded-lg text-gray-400 hover:text-white transition-colors">
                            <MoreVertical className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <div className="text-gray-400">
                      <Mail className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p className="text-lg mb-2">No campaigns found</p>
                      <p className="text-sm mb-4">
                        {searchQuery || statusFilter !== 'all' 
                          ? 'No campaigns match your filters. Try adjusting your search.'
                          : 'Create your first campaign to get started'
                        }
                      </p>
                      <Link href="/dashboard/marketing/campaigns/new">
                        <Button variant="primary">
                          <Plus className="h-4 w-4 mr-2" />
                          Create Your First Campaign
                        </Button>
                      </Link>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}