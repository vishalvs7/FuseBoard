'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { 
  Bell, BellOff, Mail, MessageSquare, Calendar, Users,
  CheckCircle, XCircle, Settings, Filter, Trash2,
  Eye, EyeOff, ArrowRight, Clock
} from 'lucide-react';

export default function NotificationsPage() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailDigest, setEmailDigest] = useState(true);
  const [unreadOnly, setUnreadOnly] = useState(false);

  const notifications = [
    {
      id: 1,
      type: 'campaign',
      title: 'Campaign Performance Alert',
      message: 'Your "Q1 Product Launch" campaign achieved 85% open rate',
      time: '2 minutes ago',
      read: false,
      priority: 'high'
    },
    {
      id: 2,
      type: 'lead',
      title: 'New Lead Captured',
      message: 'John Smith from Acme Corp visited pricing page 3 times',
      time: '1 hour ago',
      read: false,
      priority: 'medium'
    },
    {
      id: 3,
      type: 'deal',
      title: 'Deal Stage Updated',
      message: 'Enterprise Platform deal moved to Negotiation stage',
      time: '3 hours ago',
      read: true,
      priority: 'medium'
    },
    {
      id: 4,
      type: 'system',
      title: 'Weekly Report Ready',
      message: 'Your weekly marketing performance report is available',
      time: 'Yesterday',
      read: true,
      priority: 'low'
    },
    {
      id: 5,
      type: 'team',
      title: 'Team Activity',
      message: 'Sarah Johnson added 5 new contacts to the CRM',
      time: '2 days ago',
      read: true,
      priority: 'low'
    },
  ];

  const getNotificationIcon = (type: string) => {
    switch(type) {
      case 'campaign': return <Mail className="h-5 w-5 text-blue-400" />;
      case 'lead': return <Users className="h-5 w-5 text-green-400" />;
      case 'deal': return <Calendar className="h-5 w-5 text-purple-400" />;
      case 'system': return <Bell className="h-5 w-5 text-yellow-400" />;
      case 'team': return <MessageSquare className="h-5 w-5 text-accent" />;
      default: return <Bell className="h-5 w-5 text-gray-400" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'bg-red-500/20 text-red-400';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400';
      case 'low': return 'bg-gray-500/20 text-gray-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const markAllAsRead = () => {
    // In real app, this would update all notifications
    alert('All notifications marked as read');
  };

  const clearAll = () => {
    if (confirm('Are you sure you want to clear all notifications?')) {
      // In real app, this would clear all notifications
      alert('All notifications cleared');
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Notifications</h1>
          <p className="text-gray-400 body-font">Manage your alerts and notification preferences</p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant={notificationsEnabled ? "primary" : "outline"} 
            icon={notificationsEnabled ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
            onClick={() => setNotificationsEnabled(!notificationsEnabled)}
          >
            {notificationsEnabled ? 'Notifications On' : 'Notifications Off'}
          </Button>
          <Button variant="outline" icon={<Settings className="h-4 w-4" />}>
            Settings
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Notification List */}
        <div className="lg:col-span-2">
          <div className="glass-effect p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-semibold heading-font">Recent Notifications</h2>
                <p className="text-sm text-gray-500 mt-1 body-font">
                  {notifications.filter(n => !n.read).length} unread • {notifications.length} total
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={markAllAsRead}>
                  Mark all as read
                </Button>
                <Button variant="outline" size="sm" onClick={clearAll} className="text-red-400 border-red-400/20">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Filters */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setUnreadOnly(!unreadOnly)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                  unreadOnly 
                    ? 'bg-accent text-primary-dark' 
                    : 'bg-primary-light text-gray-400 hover:text-white'
                }`}
              >
                {unreadOnly ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span className="text-sm font-medium">Unread Only</span>
              </button>
              <Button variant="outline" size="sm" icon={<Filter className="h-4 w-4" />}>
                Filter
              </Button>
            </div>

            {/* Notifications List */}
            <div className="space-y-4">
              {notifications
                .filter(n => !unreadOnly || !n.read)
                .map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 rounded-xl border transition-all ${
                      notification.read 
                        ? 'border-primary-light bg-primary/30' 
                        : 'border-accent/30 bg-accent/10'
                    }`}
                  >
                    <div className="flex gap-4">
                      {/* Icon */}
                      <div className="flex-shrink-0">
                        <div className="h-12 w-12 rounded-lg bg-primary-light flex items-center justify-center">
                          {getNotificationIcon(notification.type)}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold mb-1 heading-font">{notification.title}</h3>
                            <p className="text-gray-300 body-font">{notification.message}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(notification.priority)}`}>
                              {notification.priority}
                            </span>
                            {!notification.read && (
                              <span className="h-2 w-2 rounded-full bg-accent"></span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Clock className="h-4 w-4" />
                            <span className="body-font">{notification.time}</span>
                          </div>
                          <div className="flex gap-2">
                            {!notification.read && (
                              <Button variant="ghost" size="sm" icon={<CheckCircle className="h-4 w-4" />}>
                                Mark Read
                              </Button>
                            )}
                            <Button variant="ghost" size="sm" icon={<ArrowRight className="h-4 w-4" />}>
                              View
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="space-y-6">
          <div className="glass-effect p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-6 heading-font">Notification Settings</h2>
            <div className="space-y-6">
              {/* Email Digest */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium mb-1 body-font">Email Digest</h3>
                  <p className="text-sm text-gray-500 body-font">Daily summary of important updates</p>
                </div>
                <button
                  onClick={() => setEmailDigest(!emailDigest)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    emailDigest ? 'bg-accent' : 'bg-primary-light'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      emailDigest ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Notification Types */}
              <div className="space-y-4">
                <h3 className="font-medium body-font">Notification Types</h3>
                {[
                  { label: 'Campaign Performance', enabled: true },
                  { label: 'New Leads', enabled: true },
                  { label: 'Deal Updates', enabled: true },
                  { label: 'Team Activities', enabled: false },
                  { label: 'System Alerts', enabled: true },
                ].map((type, idx) => (
                  <label key={idx} className="flex items-center justify-between cursor-pointer">
                    <span className="body-font">{type.label}</span>
                    <input
                      type="checkbox"
                      defaultChecked={type.enabled}
                      className="h-4 w-4 rounded border-primary-light bg-primary text-accent focus:ring-accent"
                    />
                  </label>
                ))}
              </div>

              {/* Channels */}
              <div className="space-y-4">
                <h3 className="font-medium body-font">Delivery Channels</h3>
                {[
                  { label: 'In-app Notifications', enabled: true, icon: <Bell className="h-4 w-4" /> },
                  { label: 'Email Alerts', enabled: true, icon: <Mail className="h-4 w-4" /> },
                  { label: 'Browser Push', enabled: false, icon: <MessageSquare className="h-4 w-4" /> },
                  { label: 'Mobile Push', enabled: false, icon: <Bell className="h-4 w-4" /> },
                ].map((channel, idx) => (
                  <label key={idx} className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-2">
                      {channel.icon}
                      <span className="body-font">{channel.label}</span>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked={channel.enabled}
                      className="h-4 w-4 rounded border-primary-light bg-primary text-accent focus:ring-accent"
                    />
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Notification Stats */}
          <div className="glass-effect p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-6 heading-font">Notification Stats</h2>
            <div className="space-y-4">
              {[
                { label: 'Today', count: 8 },
                { label: 'This Week', count: 42 },
                { label: 'This Month', count: 156 },
                { label: 'Unread', count: 3 },
              ].map((stat, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-primary/50 rounded-lg">
                  <span className="body-font">{stat.label}</span>
                  <span className="text-xl font-bold">{stat.count}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-primary-light">
              <Button variant="outline" className="w-full" icon={<XCircle className="h-4 w-4" />}>
                Turn Off All Notifications
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
