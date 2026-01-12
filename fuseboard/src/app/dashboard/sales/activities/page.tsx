'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { 
  Plus, Calendar, Phone, Mail, MessageSquare, 
  Video, CheckCircle, Clock, Filter, Search,
  ChevronDown, MoreVertical, User
} from 'lucide-react';

export default function ActivitiesPage() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const activities = [
    { 
      id: 1, 
      type: 'call', 
      title: 'Follow-up call with Acme Corp', 
      contact: 'John Smith', 
      company: 'Acme Corporation',
      date: 'Today, 2:30 PM', 
      status: 'scheduled', 
      duration: '30 min',
      notes: 'Discuss proposal feedback'
    },
    { 
      id: 2, 
      type: 'email', 
      title: 'Send pricing details', 
      contact: 'Sarah Johnson', 
      company: 'TechStart Inc',
      date: 'Today, 11:00 AM', 
      status: 'completed', 
      duration: 'Completed',
      notes: 'Include enterprise pricing'
    },
    { 
      id: 3, 
      type: 'meeting', 
      title: 'Product demo', 
      contact: 'Mike Wilson', 
      company: 'Global Solutions',
      date: 'Tomorrow, 10:00 AM', 
      status: 'scheduled', 
      duration: '60 min',
      notes: 'Prepare demo environment'
    },
    { 
      id: 4, 
      type: 'task', 
      title: 'Update sales deck', 
      contact: '', 
      company: '',
      date: 'Jan 15, 2024', 
      status: 'overdue', 
      duration: '2 hours',
      notes: 'Add new case studies'
    },
    { 
      id: 5, 
      type: 'call', 
      title: 'Check-in call', 
      contact: 'Emily Chen', 
      company: 'Innovate Co',
      date: 'Yesterday, 3:45 PM', 
      status: 'completed', 
      duration: '15 min',
      notes: 'Customer satisfaction check'
    },
  ];

  const getActivityIcon = (type: string) => {
    switch(type) {
      case 'call': return <Phone className="h-5 w-5 text-blue-400" />;
      case 'email': return <Mail className="h-5 w-5 text-green-400" />;
      case 'meeting': return <Video className="h-5 w-5 text-purple-400" />;
      case 'task': return <CheckCircle className="h-5 w-5 text-yellow-400" />;
      default: return <MessageSquare className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'scheduled': return 'bg-blue-500/20 text-blue-400';
      case 'completed': return 'bg-green-500/20 text-green-400';
      case 'overdue': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Activities</h1>
          <p className="text-gray-400 body-font">Track calls, emails, meetings, and tasks</p>
        </div>
        <Button variant="primary" icon={<Plus className="h-4 w-4" />}>
          Log Activity
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Today', count: 3, color: 'bg-blue-500/20', icon: <Calendar className="h-6 w-6 text-blue-400" /> },
          { label: 'Upcoming', count: 8, color: 'bg-purple-500/20', icon: <Clock className="h-6 w-6 text-purple-400" /> },
          { label: 'Overdue', count: 2, color: 'bg-red-500/20', icon: <Clock className="h-6 w-6 text-red-400" /> },
          { label: 'Completed', count: 42, color: 'bg-green-500/20', icon: <CheckCircle className="h-6 w-6 text-green-400" /> },
        ].map((stat, idx) => (
          <div key={idx} className="glass-effect p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                {stat.icon}
              </div>
              <span className="text-2xl font-bold">{stat.count}</span>
            </div>
            <p className="text-gray-500 body-font">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search activities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-primary-light border border-primary-light/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'call', 'email', 'meeting', 'task'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-accent text-primary-dark'
                  : 'bg-primary-light text-gray-400 hover:text-white'
              }`}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
          <Button variant="outline" icon={<Filter className="h-4 w-4" />}>
            More Filters
            <ChevronDown className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Activities Timeline */}
      <div className="glass-effect p-6 rounded-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold heading-font">Activity Timeline</h2>
          <div className="flex gap-2">
            <span className="text-sm text-gray-500 body-font">Sort by:</span>
            <select className="bg-primary-light border border-primary-light/50 rounded-lg px-3 py-1 text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent">
              <option>Due Date</option>
              <option>Priority</option>
              <option>Type</option>
            </select>
          </div>
        </div>

        <div className="space-y-6">
          {activities.map((activity) => (
            <div key={activity.id} className="flex gap-6 p-4 rounded-xl border border-primary-light hover:border-accent/30 transition-colors">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-lg bg-primary-light flex items-center justify-center">
                  {getActivityIcon(activity.type)}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-semibold mb-1 heading-font">{activity.title}</h3>
                    {activity.contact && (
                      <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <User className="h-4 w-4" />
                        <span className="body-font">{activity.contact}</span>
                        {activity.company && (
                          <>
                            <span className="text-gray-600">•</span>
                            <span className="body-font">{activity.company}</span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)} body-font`}>
                      {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                    </span>
                    <button className="p-2 hover:bg-primary-light rounded-lg">
                      <MoreVertical className="h-5 w-5 text-gray-500" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span className="body-font">{activity.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span className="body-font">{activity.duration}</span>
                  </div>
                </div>

                {activity.notes && (
                  <div className="mt-3 p-3 bg-primary/50 rounded-lg">
                    <p className="text-sm text-gray-300 body-font">{activity.notes}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Log */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <div className="glass-effect p-6 rounded-2xl">
          <h2 className="text-xl font-semibold mb-6 heading-font">Quick Log</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-16" icon={<Phone className="h-5 w-5" />}>
                Log Call
              </Button>
              <Button variant="outline" className="h-16" icon={<Mail className="h-5 w-5" />}>
                Log Email
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-16" icon={<Video className="h-5 w-5" />}>
                Log Meeting
              </Button>
              <Button variant="outline" className="h-16" icon={<CheckCircle className="h-5 w-5" />}>
                Add Task
              </Button>
            </div>
          </div>
        </div>

        <div className="glass-effect p-6 rounded-2xl">
          <h2 className="text-xl font-semibold mb-6 heading-font">Activity Summary</h2>
          <div className="space-y-4">
            {[
              { type: 'Calls', count: 24, trend: '+12%' },
              { type: 'Emails', count: 142, trend: '+8%' },
              { type: 'Meetings', count: 18, trend: '+24%' },
              { type: 'Tasks', count: 36, trend: '+5%' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-primary/50 rounded-lg">
                <div>
                  <p className="font-medium body-font">{item.type}</p>
                  <p className="text-2xl font-bold mt-1">{item.count}</p>
                </div>
                <div className="text-right">
                  <p className="text-green-400 font-medium body-font">{item.trend}</p>
                  <p className="text-sm text-gray-500">vs last week</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
