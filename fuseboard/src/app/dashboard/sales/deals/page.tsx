'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { 
  Plus, Filter, Search, TrendingUp, DollarSign, 
  Calendar, Users, Target, MoreVertical, 
  ChevronDown, Download, Eye, Edit, Archive
} from 'lucide-react';

export default function DealsPage() {
  const [view, setView] = useState('list');
  const [filter, setFilter] = useState('all');

  const deals = [
    { 
      id: 1, 
      name: 'Enterprise Platform License', 
      company: 'Acme Corporation', 
      value: 85000, 
      stage: 'negotiation', 
      probability: 75,
      owner: 'John Smith',
      created: 'Jan 5, 2024',
      closeDate: 'Feb 15, 2024',
      notes: 'Final pricing discussion'
    },
    { 
      id: 2, 
      name: 'CRM Implementation', 
      company: 'TechStart Inc', 
      value: 45000, 
      stage: 'proposal', 
      probability: 60,
      owner: 'Sarah Johnson',
      created: 'Jan 10, 2024',
      closeDate: 'Jan 31, 2024',
      notes: 'Awaiting budget approval'
    },
    { 
      id: 3, 
      name: 'Marketing Suite', 
      company: 'Global Solutions', 
      value: 32000, 
      stage: 'qualified', 
      probability: 40,
      owner: 'Mike Wilson',
      created: 'Jan 12, 2024',
      closeDate: 'Mar 1, 2024',
      notes: 'Technical evaluation in progress'
    },
    { 
      id: 4, 
      name: 'Annual Support Contract', 
      company: 'Innovate Co', 
      value: 15000, 
      stage: 'closed-won', 
      probability: 100,
      owner: 'Emily Chen',
      created: 'Dec 15, 2023',
      closeDate: 'Jan 10, 2024',
      notes: 'Renewal completed'
    },
    { 
      id: 5, 
      name: 'Custom Integration', 
      company: 'Digital Future', 
      value: 28000, 
      stage: 'discovery', 
      probability: 25,
      owner: 'Robert Kim',
      created: 'Jan 18, 2024',
      closeDate: 'Mar 30, 2024',
      notes: 'Requirements gathering'
    },
  ];

  const getStageColor = (stage: string) => {
    switch(stage) {
      case 'discovery': return 'bg-gray-500/20 text-gray-400';
      case 'qualified': return 'bg-blue-500/20 text-blue-400';
      case 'proposal': return 'bg-yellow-500/20 text-yellow-400';
      case 'negotiation': return 'bg-purple-500/20 text-purple-400';
      case 'closed-won': return 'bg-green-500/20 text-green-400';
      case 'closed-lost': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Deals</h1>
          <p className="text-gray-400 body-font">Manage your sales opportunities and track progress</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={<Download className="h-4 w-4" />}>
            Export
          </Button>
          <Button variant="primary" icon={<Plus className="h-4 w-4" />}>
            Create Deal
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { 
            label: 'Total Pipeline', 
            value: formatCurrency(205000), 
            change: '+18%', 
            icon: <DollarSign className="h-6 w-6 text-blue-400" />,
            color: 'bg-blue-500/20'
          },
          { 
            label: 'Won This Month', 
            value: formatCurrency(65000), 
            change: '+24%', 
            icon: <TrendingUp className="h-6 w-6 text-green-400" />,
            color: 'bg-green-500/20'
          },
          { 
            label: 'Avg. Deal Size', 
            value: formatCurrency(41000), 
            change: '+8%', 
            icon: <Target className="h-6 w-6 text-purple-400" />,
            color: 'bg-purple-500/20'
          },
          { 
            label: 'Win Rate', 
            value: '42%', 
            change: '+5%', 
            icon: <Users className="h-6 w-6 text-accent" />,
            color: 'bg-accent/20'
          },
        ].map((stat, idx) => (
          <div key={idx} className="glass-effect p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                {stat.icon}
              </div>
              <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold mb-1">{stat.value}</p>
            <p className="text-gray-500 body-font">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search deals by name, company, or value..."
            className="w-full pl-10 pr-4 py-3 bg-primary-light border border-primary-light/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />
        </div>
        <div className="flex gap-3">
          <div className="flex rounded-lg overflow-hidden">
            <button
              onClick={() => setView('list')}
              className={`px-4 py-2 text-sm font-medium ${
                view === 'list'
                  ? 'bg-accent text-primary-dark'
                  : 'bg-primary-light text-gray-400 hover:text-white'
              }`}
            >
              List
            </button>
            <button
              onClick={() => setView('board')}
              className={`px-4 py-2 text-sm font-medium ${
                view === 'board'
                  ? 'bg-accent text-primary-dark'
                  : 'bg-primary-light text-gray-400 hover:text-white'
              }`}
            >
              Board
            </button>
          </div>
          <Button variant="outline" icon={<Filter className="h-4 w-4" />}>
            Filter
            <ChevronDown className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Deals Table */}
      <div className="glass-effect p-6 rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary-light/30">
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Deal Name</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Company</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Value</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Stage</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Probability</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Owner</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Close Date</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Actions</th>
              </tr>
            </thead>
            <tbody>
              {deals.map((deal) => (
                <tr key={deal.id} className="border-b border-primary-light/10 hover:bg-primary-light/20">
                  <td className="py-4">
                    <div>
                      <div className="font-medium body-font">{deal.name}</div>
                      <div className="text-sm text-gray-500">Created: {deal.created}</div>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="font-medium body-font">{deal.company}</div>
                  </td>
                  <td className="py-4">
                    <div className="text-xl font-bold text-accent">{formatCurrency(deal.value)}</div>
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStageColor(deal.stage)} body-font`}>
                      {deal.stage.replace('-', ' ').toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center">
                      <div className="w-24 h-2 bg-primary-light rounded-full mr-3 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            deal.probability >= 75 ? 'bg-green-500' :
                            deal.probability >= 50 ? 'bg-yellow-500' :
                            deal.probability >= 25 ? 'bg-blue-500' : 'bg-gray-500'
                          }`}
                          style={{ width: `${deal.probability}%` }}
                        />
                      </div>
                      <span className="font-medium body-font">{deal.probability}%</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center">
                        <span className="text-accent text-xs font-semibold">
                          {deal.owner.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <span className="body-font">{deal.owner}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span className="body-font">{deal.closeDate}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" icon={<Eye className="h-4 w-4" />}>
                        View
                      </Button>
                      <Button variant="ghost" size="sm" icon={<Edit className="h-4 w-4" />}>
                        Edit
                      </Button>
                      <button className="p-2 hover:bg-primary-light rounded-lg">
                        <MoreVertical className="h-5 w-5 text-gray-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary Footer */}
        <div className="mt-6 pt-6 border-t border-primary-light">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 body-font">
                Showing {deals.length} of 24 deals • Total pipeline value: <span className="font-bold text-accent">{formatCurrency(205000)}</span>
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Previous
              </Button>
              <Button variant="outline" size="sm" className="bg-accent/20 text-accent">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Pipeline Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <div className="glass-effect p-6 rounded-2xl">
          <h2 className="text-xl font-semibold mb-6 heading-font">Pipeline Forecast</h2>
          <div className="space-y-4">
            {[
              { month: 'January', amount: 85000, probability: 85, deals: 4 },
              { month: 'February', amount: 125000, probability: 72, deals: 6 },
              { month: 'March', amount: 95000, probability: 65, deals: 5 },
              { month: 'April', amount: 110000, probability: 45, deals: 7 },
            ].map((forecast, idx) => (
              <div key={idx} className="p-4 bg-primary/50 rounded-lg">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <p className="font-medium body-font">{forecast.month}</p>
                    <p className="text-sm text-gray-500">{forecast.deals} deals</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-accent">{formatCurrency(forecast.amount)}</p>
                    <p className="text-sm text-gray-500">{forecast.probability}% probability</p>
                  </div>
                </div>
                <div className="h-2 bg-primary-light rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full"
                    style={{ width: `${forecast.probability}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-effect p-6 rounded-2xl">
          <h2 className="text-xl font-semibold mb-6 heading-font">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-16" icon={<Plus className="h-5 w-5" />}>
              New Deal
            </Button>
            <Button variant="outline" className="h-16" icon={<Filter className="h-5 w-5" />}>
              Filter View
            </Button>
            <Button variant="outline" className="h-16" icon={<Download className="h-5 w-5" />}>
              Export Data
            </Button>
            <Button variant="outline" className="h-16" icon={<Archive className="h-5 w-5" />}>
              Archive Deals
            </Button>
          </div>
          <div className="mt-6 p-4 bg-primary/50 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <Target className="h-5 w-5 text-accent" />
              <span className="font-medium body-font">Sales Target Progress</span>
            </div>
            <div className="mb-2">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Q1 Target: {formatCurrency(300000)}</span>
                <span className="text-accent font-medium">68%</span>
              </div>
              <div className="h-2 bg-primary-light rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-500 to-accent rounded-full"
                  style={{ width: '68%' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}