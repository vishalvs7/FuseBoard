'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { 
  Plus, Filter, Search, TrendingUp,
  DollarSign, Users, Calendar, MoreVertical,
  ArrowUpRight, ArrowDownRight
} from 'lucide-react';

export default function SalesPipelinePage() {
  const [search, setSearch] = useState('');
  
  const pipelineStages = [
    { name: 'Lead', count: 24, value: '$12,000', color: 'bg-gray-500' },
    { name: 'Contacted', count: 18, value: '$45,000', color: 'bg-blue-500' },
    { name: 'Qualified', count: 12, value: '$85,000', color: 'bg-yellow-500' },
    { name: 'Proposal', count: 8, value: '$120,000', color: 'bg-purple-500' },
    { name: 'Negotiation', count: 5, value: '$75,000', color: 'bg-orange-500' },
    { name: 'Closed Won', count: 3, value: '$65,000', color: 'bg-green-500' },
    { name: 'Closed Lost', count: 4, value: '$0', color: 'bg-red-500' },
  ];

  const deals = [
    { id: 1, name: 'Acme Corporation', stage: 'Proposal', value: '$45,000', probability: 75, contact: 'John Smith', days: 3 },
    { id: 2, name: 'TechStart Inc', stage: 'Negotiation', value: '$28,000', probability: 60, contact: 'Sarah Johnson', days: 7 },
    { id: 3, name: 'Global Solutions', stage: 'Qualified', value: '$85,000', probability: 40, contact: 'Mike Wilson', days: 14 },
    { id: 4, name: 'Innovate Co', stage: 'Contacted', value: '$32,000', probability: 20, contact: 'Emily Chen', days: 2 },
    { id: 5, name: 'Digital Future', stage: 'Lead', value: '$15,000', probability: 10, contact: 'Robert Kim', days: 1 },
    { id: 6, name: 'NextGen Tech', stage: 'Closed Won', value: '$65,000', probability: 100, contact: 'Lisa Wang', days: 0 },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Sales Pipeline</h1>
          <p className="text-gray-400 body-font">Track and manage your sales deals and opportunities</p>
        </div>
        <Button variant="primary" icon={<Plus className="h-4 w-4" />}>
          Add New Deal
        </Button>
      </div>

      {/* Pipeline Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="glass-effect p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-blue-500/20">
              <DollarSign className="h-6 w-6 text-blue-400" />
            </div>
            <span className="text-green-400 text-sm font-medium">+18%</span>
          </div>
          <p className="text-3xl font-bold mb-1">$402,000</p>
          <p className="text-gray-500 body-font">Total Pipeline Value</p>
        </div>
        
        <div className="glass-effect p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-green-500/20">
              <TrendingUp className="h-6 w-6 text-green-400" />
            </div>
            <span className="text-green-400 text-sm font-medium">+24%</span>
          </div>
          <p className="text-3xl font-bold mb-1">14</p>
          <p className="text-gray-500 body-font">Active Deals</p>
        </div>
        
        <div className="glass-effect p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-purple-500/20">
              <Users className="h-6 w-6 text-purple-400" />
            </div>
            <span className="text-green-400 text-sm font-medium">+8%</span>
          </div>
          <p className="text-3xl font-bold mb-1">74</p>
          <p className="text-gray-500 body-font">Total Leads</p>
        </div>
        
        <div className="glass-effect p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-accent/20">
              <Calendar className="h-6 w-6 text-accent" />
            </div>
            <span className="text-green-400 text-sm font-medium">+15%</span>
          </div>
          <p className="text-3xl font-bold mb-1">$65,000</p>
          <p className="text-gray-500 body-font">Closed This Month</p>
        </div>
      </div>

      {/* Pipeline Visualization */}
      <div className="glass-effect p-6 rounded-2xl mb-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-semibold heading-font">Pipeline Stages</h2>
          <div className="flex items-center gap-2">
            <span className="text-gray-500 text-sm body-font">Total: $402,000</span>
            <Button variant="ghost" size="sm" icon={<Filter className="h-4 w-4" />}>
              Filter
            </Button>
          </div>
        </div>
        
        <div className="flex items-end justify-between mb-4">
          {pipelineStages.map((stage, idx) => (
            <div key={idx} className="text-center flex-1">
              <div className="mb-2">
                <div className={`h-${Math.min(24, stage.count * 2)} mx-2 rounded-t-lg ${stage.color}`} />
              </div>
              <p className="font-medium mb-1 body-font">{stage.name}</p>
              <p className="text-2xl font-bold">{stage.count}</p>
              <p className="text-sm text-gray-500 body-font">{stage.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Deals Table */}
      <div className="glass-effect p-6 rounded-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold heading-font">Recent Deals</h2>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search deals..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 bg-primary-light border border-primary-light/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>
            <Button variant="outline" icon={<Filter className="h-4 w-4" />}>
              Filter
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary-light/30">
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Deal Name</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Stage</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Value</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Probability</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Contact</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Days</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Actions</th>
              </tr>
            </thead>
            <tbody>
              {deals.map((deal) => (
                <tr key={deal.id} className="border-b border-primary-light/10 hover:bg-primary-light/20">
                  <td className="py-4">
                    <div className="font-medium body-font">{deal.name}</div>
                    <div className="text-sm text-gray-500">ID: DEAL-{deal.id.toString().padStart(3, '0')}</div>
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      deal.stage === 'Lead' ? 'bg-gray-500/20 text-gray-400' :
                      deal.stage === 'Contacted' ? 'bg-blue-500/20 text-blue-400' :
                      deal.stage === 'Qualified' ? 'bg-yellow-500/20 text-yellow-400' :
                      deal.stage === 'Proposal' ? 'bg-purple-500/20 text-purple-400' :
                      deal.stage === 'Negotiation' ? 'bg-orange-500/20 text-orange-400' :
                      'bg-green-500/20 text-green-400'
                    } body-font`}>
                      {deal.stage}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="font-bold body-font">{deal.value}</div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center">
                      <div className="w-24 h-2 bg-primary-light rounded-full mr-3 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-green-500 to-accent rounded-full"
                          style={{ width: `${deal.probability}%` }}
                        />
                      </div>
                      <span className="font-medium body-font">{deal.probability}%</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="body-font">{deal.contact}</div>
                    <div className="text-sm text-gray-500">Sales Rep</div>
                  </td>
                  <td className="py-4">
                    <div className={`flex items-center ${
                      deal.days < 3 ? 'text-green-400' :
                      deal.days < 7 ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {deal.days === 0 ? 'Today' : `${deal.days} days`}
                      {deal.days < 3 && <ArrowUpRight className="h-4 w-4 ml-1" />}
                    </div>
                  </td>
                  <td className="py-4">
                    <button className="p-2 hover:bg-primary-light rounded-lg">
                      <MoreVertical className="h-5 w-5 text-gray-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}