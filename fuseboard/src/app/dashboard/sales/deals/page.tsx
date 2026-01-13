// /src/app/dashboard/sales/deals/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { dealService } from '@/lib/services/deal.service';
import type { Deal } from '@/types';
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  User,
  Building,
  Filter,
  Search,
  Plus,
  MoreVertical,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';

// Define pipeline stages with colors
const PIPELINE_STAGES = [
  { id: 'lead', name: 'Lead', color: 'bg-gray-500/20 text-gray-400', order: 1 },
  { id: 'qualified', name: 'Qualified', color: 'bg-blue-500/20 text-blue-400', order: 2 },
  { id: 'proposal', name: 'Proposal', color: 'bg-purple-500/20 text-purple-400', order: 3 },
  { id: 'negotiation', name: 'Negotiation', color: 'bg-yellow-500/20 text-yellow-400', order: 4 },
  { id: 'closed_won', name: 'Won', color: 'bg-green-500/20 text-green-400', order: 5 },
  { id: 'closed_lost', name: 'Lost', color: 'bg-red-500/20 text-red-400', order: 6 }
];

export default function DealsPage() {
  const { user } = useAuth();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!user) return;

    const loadDeals = async () => {
      try {
        setLoading(true);
        setError('');
        
        // Get company ID
        const companyId = (user as any).companyId || user.companyId;
        
        if (!companyId) {
          setError('Company ID not found. Please complete your profile.');
          setLoading(false);
          return;
        }

        // Get deals from your service
        const allDeals = await dealService.getDealsByCompany(companyId);
        setDeals(allDeals || []);
        
      } catch (err: any) {
        console.error('Error loading deals:', err);
        setError(`Failed to load deals: ${err.message}`);
        setDeals([]);
      } finally {
        setLoading(false);
      }
    };

    loadDeals();
  }, [user]);

  // Filter deals based on stage and search
  const filteredDeals = deals.filter(deal => {
    const matchesStage = stageFilter === 'all' || deal.stage === stageFilter;
    const matchesSearch = !searchQuery || 
      deal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (deal.contactName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (deal.companyName || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesStage && matchesSearch;
  });

  // Calculate pipeline stats
  const pipelineStats = PIPELINE_STAGES.map(stage => {
    const stageDeals = deals.filter(d => d.stage === stage.id);
    const totalValue = stageDeals.reduce((sum, d) => sum + (d.amount || 0), 0);
    return {
      ...stage,
      count: stageDeals.length,
      value: totalValue
    };
  });

  // Calculate overall stats
  const totalValue = deals.reduce((sum, d) => sum + (d.amount || 0), 0);
  const wonDeals = deals.filter(d => d.stage === 'closed_won');
  const lostDeals = deals.filter(d => d.stage === 'closed_lost');
  const activeDeals = deals.filter(d => !d.stage?.includes('closed'));
  const winRate = wonDeals.length + lostDeals.length > 0 
    ? (wonDeals.length / (wonDeals.length + lostDeals.length)) * 100 
    : 0;

  // Format currency
  const formatCurrency = (amount?: number) => {
    if (!amount) return '$0';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Format date
  const formatDate = (date?: Date | string) => {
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

  // Get days until close
  const getDaysUntilClose = (closeDate?: Date | string) => {
    if (!closeDate) return null;
    
    try {
      const date = typeof closeDate === 'string' ? new Date(closeDate) : closeDate;
      if (isNaN(date.getTime())) return null;
      
      const now = new Date();
      const diffTime = date.getTime() - now.getTime();
      const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return days;
    } catch {
      return null;
    }
  };

  // Get stage display info
  const getStageInfo = (stageId: string) => {
    return PIPELINE_STAGES.find(s => s.id === stageId) || PIPELINE_STAGES[0];
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading deals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Sales Pipeline</h1>
          <p className="text-gray-400 mt-2">
            {activeDeals.length} active deals • {formatCurrency(totalValue)} total pipeline
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Link href="/dashboard/sales/deals/new">
            <Button variant="primary" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Deal
            </Button>
          </Link>
        </div>
      </div>

      {/* Pipeline Overview */}
      <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/50">
        <h2 className="text-xl font-semibold text-white mb-6">Pipeline Overview</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4">
          {pipelineStats.map((stage) => (
            <div 
              key={stage.id} 
              className={`p-4 rounded-xl border ${stage.color.replace('bg-', 'bg-').replace('text-', 'border-')}/30`}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">{stage.count}</div>
                <div className="text-sm font-medium mb-2">{stage.name}</div>
                <div className="text-xs text-gray-400">{formatCurrency(stage.value)}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Win Rate</p>
                <p className="text-2xl font-bold text-white mt-1">{winRate.toFixed(1)}%</p>
              </div>
              <div className="p-2 bg-green-500/10 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Active Deals</p>
                <p className="text-2xl font-bold text-white mt-1">{activeDeals.length}</p>
              </div>
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Clock className="h-5 w-5 text-blue-500" />
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Avg Deal Size</p>
                <p className="text-2xl font-bold text-white mt-1">
                  {deals.length > 0 
                    ? formatCurrency(totalValue / deals.length)
                    : '$0'
                  }
                </p>
              </div>
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <DollarSign className="h-5 w-5 text-orange-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deals Table */}
      <Card className="overflow-hidden">
        <div className="p-6 border-b border-gray-700/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="search"
                placeholder="Search deals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setStageFilter('all')}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                  stageFilter === 'all'
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
                }`}
              >
                All Deals
              </button>
              {PIPELINE_STAGES.map((stage) => (
                <button
                  key={stage.id}
                  onClick={() => setStageFilter(stage.id)}
                  className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    stageFilter === stage.id
                      ? stage.color.replace('bg-', 'bg-').replace('/20', '') + ' text-white'
                      : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
                  }`}
                >
                  {stage.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/30">
              <tr>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Deal</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Stage</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Contact</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Value</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Close Date</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {filteredDeals.length > 0 ? (
                filteredDeals.map((deal) => {
                  const stageInfo = getStageInfo(deal.stage);
                  const daysUntilClose = getDaysUntilClose(deal.expectedClose);
                  
                  return (
                    <tr key={deal.id} className="hover:bg-gray-800/30 transition-colors">
                      <td className="py-4 px-6">
                        <div>
                          <div className="font-medium text-white">{deal.name}</div>
                          <div className="text-sm text-gray-400 mt-1 flex items-center">
                            <Building className="h-3 w-3 mr-1" />
                            {deal.companyName || 'No company'}
                          </div>
                        </div>
                      </td>
                      
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stageInfo.color}`}>
                            {stageInfo.name}
                          </span>
                          {deal.probability && (
                            <span className="text-xs text-gray-500 ml-2">
                              {deal.probability}%
                            </span>
                          )}
                        </div>
                        {daysUntilClose !== null && daysUntilClose > 0 && (
                          <div className="text-xs text-gray-500 mt-1">
                            {daysUntilClose} days to close
                          </div>
                        )}
                      </td>
                      
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <div className="p-1.5 bg-gray-800/50 rounded mr-2">
                            <User className="h-4 w-4 text-gray-300" />
                          </div>
                          <div>
                            <div className="text-white">{deal.contactName || 'Unassigned'}</div>
                            <div className="text-xs text-gray-400">
                              {deal.contactEmail || 'No email'}
                            </div>
                          </div>
                        </div>
                      </td>
                      
                      <td className="py-4 px-6">
                        <div className="space-y-1">
                          <div className="text-lg font-semibold text-white">
                            {formatCurrency(deal.amount)}
                          </div>
                          {deal.probability && deal.amount && (
                            <div className="text-xs text-gray-400">
                              Expected: {formatCurrency(deal.amount * (deal.probability / 100))}
                            </div>
                          )}
                        </div>
                      </td>
                      
                      <td className="py-4 px-6">
                        <div className="space-y-1">
                          <div className="text-white">
                            {formatDate(deal.expectedClose)}
                          </div>
                          {deal.actualClose && (
                            <div className="text-xs text-gray-400">
                              Closed: {formatDate(deal.actualClose)}
                            </div>
                          )}
                        </div>
                      </td>
                      
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <button className="p-1.5 hover:bg-gray-700/50 rounded-lg text-gray-400 hover:text-white transition-colors text-sm">
                            Edit
                          </button>
                          {deal.stage === 'closed_won' && (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          )}
                          {deal.stage === 'closed_lost' && (
                            <XCircle className="h-4 w-4 text-red-500" />
                          )}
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
                      <DollarSign className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p className="text-lg mb-2">No deals found</p>
                      <p className="text-sm mb-4">
                        {searchQuery || stageFilter !== 'all' 
                          ? 'No deals match your filters. Try adjusting your search.'
                          : 'Create your first deal to get started'
                        }
                      </p>
                      <Link href="/dashboard/sales/deals/new">
                        <Button variant="primary">
                          <Plus className="h-4 w-4 mr-2" />
                          Create Your First Deal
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