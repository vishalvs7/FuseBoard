'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { 
  Plus, Filter, Search, Mail, 
  Calendar, Users, BarChart3, MoreVertical,
  Play, Pause, Edit, Trash2
} from 'lucide-react';

export default function CampaignsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const campaigns = [
    { 
      id: 1, 
      name: 'Q1 Product Launch', 
      type: 'Email', 
      status: 'active', 
      sent: '2,548', 
      opens: '1,842', 
      clicks: '428', 
      ctr: '16.8%',
      scheduled: '2024-01-15',
      progress: 75
    },
    { 
      id: 2, 
      name: 'Weekly Newsletter', 
      type: 'Email', 
      status: 'completed', 
      sent: '5,842', 
      opens: '3,215', 
      clicks: '642', 
      ctr: '11.0%',
      scheduled: '2024-01-08',
      progress: 100
    },
    { 
      id: 3, 
      name: 'Webinar Invitation', 
      type: 'Email', 
      status: 'scheduled', 
      sent: '0', 
      opens: '0', 
      clicks: '0', 
      ctr: '0%',
      scheduled: '2024-01-22',
      progress: 0
    },
    { 
      id: 4, 
      name: 'Holiday Promotion', 
      type: 'Automation', 
      status: 'draft', 
      sent: '0', 
      opens: '0', 
      clicks: '0', 
      ctr: '0%',
      scheduled: 'TBD',
      progress: 30
    },
    { 
      id: 5, 
      name: 'Customer Onboarding', 
      type: 'Sequence', 
      status: 'active', 
      sent: '1,245', 
      opens: '892', 
      clicks: '214', 
      ctr: '17.2%',
      scheduled: '2024-01-05',
      progress: 60
    },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-500/20 text-green-400';
      case 'completed': return 'bg-blue-500/20 text-blue-400';
      case 'scheduled': return 'bg-yellow-500/20 text-yellow-400';
      case 'draft': return 'bg-gray-500/20 text-gray-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Campaigns</h1>
          <p className="text-gray-400 body-font">Manage and track your email marketing campaigns</p>
        </div>
        <Button variant="primary" icon={<Plus className="h-4 w-4" />}>
          Create Campaign
        </Button>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search campaigns..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-primary-light border border-primary-light/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'active', 'scheduled', 'draft', 'completed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-accent text-primary-dark'
                  : 'bg-primary-light text-gray-400 hover:text-white'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
          <Button variant="outline" icon={<Filter className="h-4 w-4" />}>
            More Filters
          </Button>
        </div>
      </div>

      {/* Campaign Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="glass-effect p-6 rounded-2xl border border-primary-light hover:border-accent/30 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-500 body-font">{campaign.type}</span>
                </div>
                <h3 className="text-lg font-semibold mb-1 heading-font">{campaign.name}</h3>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-500 body-font">Scheduled: {campaign.scheduled}</span>
                </div>
              </div>
              <button className="p-2 hover:bg-primary-light rounded-lg">
                <MoreVertical className="h-5 w-5 text-gray-500" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400 body-font">Progress</span>
                <span className="font-medium body-font">{campaign.progress}%</span>
              </div>
              <div className="h-2 bg-primary-light rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full"
                  style={{ width: `${campaign.progress}%` }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Users className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-500 body-font">Sent</span>
                </div>
                <p className="text-xl font-bold">{campaign.sent}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <BarChart3 className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-500 body-font">CTR</span>
                </div>
                <p className="text-xl font-bold">{campaign.ctr}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)} body-font`}>
                {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
              </span>
              <div className="flex gap-2">
                {campaign.status === 'draft' && (
                  <Button variant="ghost" size="sm" icon={<Edit className="h-4 w-4" />}>
                    Edit
                  </Button>
                )}
                {campaign.status === 'scheduled' && (
                  <Button variant="ghost" size="sm" icon={<Play className="h-4 w-4" />}>
                    Start
                  </Button>
                )}
                {campaign.status === 'active' && (
                  <Button variant="ghost" size="sm" icon={<Pause className="h-4 w-4" />}>
                    Pause
                  </Button>
                )}
                <Button variant="ghost" size="sm" icon={<Trash2 className="h-4 w-4" />}>
                  Delete
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="glass-effect p-6 rounded-2xl">
        <h2 className="text-xl font-semibold mb-6 heading-font">Campaign Performance</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'Total Sent', value: '12,584', change: '+24%' },
            { label: 'Avg Open Rate', value: '42.8%', change: '+8%' },
            { label: 'Avg Click Rate', value: '14.2%', change: '+12%' },
            { label: 'Total Revenue', value: '$24.8K', change: '+18%' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <p className="text-3xl font-bold mb-2">{stat.value}</p>
              <p className="text-sm text-gray-500 mb-1 body-font">{stat.label}</p>
              <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'} body-font`}>
                {stat.change} from last month
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}