'use client';

import StatsCard from '@/components/ui/StatsCard';
import Button from '@/components/ui/Button';
import { 
  BarChart3, Mail, Users, TrendingUp, 
  Eye, MousePointer, Download, Calendar,
  ArrowUp, ArrowDown
} from 'lucide-react';

export default function MarketingOverviewPage() {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Marketing Overview</h1>
          <p className="text-gray-400 body-font">Track your marketing performance and campaign results</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Last 30 days
          </Button>
          <Button variant="primary">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Website Visitors"
          value="12,847"
          change={24.5}
          icon={<Eye className="h-5 w-5" />}
          description="Total unique visitors"
        />
        <StatsCard
          title="Email Opens"
          value="3,248"
          change={12.3}
          icon={<Mail className="h-5 w-5" />}
          description="Last campaign performance"
        />
        <StatsCard
          title="Click-through Rate"
          value="4.8%"
          change={8.1}
          icon={<MousePointer className="h-5 w-5" />}
          description="Average across campaigns"
        />
        <StatsCard
          title="New Leads"
          value="142"
          change={-2.4}
          icon={<Users className="h-5 w-5" />}
          description="From all sources"
        />
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="glass-effect p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold heading-font">Website Traffic</h2>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">Daily</Button>
              <Button variant="ghost" size="sm">Weekly</Button>
              <Button variant="ghost" size="sm" className="bg-accent/20 text-accent">Monthly</Button>
            </div>
          </div>
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 body-font">Traffic chart will appear here</p>
              <p className="text-sm text-gray-600 body-font">Showing sample visualization</p>
            </div>
          </div>
        </div>

        <div className="glass-effect p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold heading-font">Campaign Performance</h2>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {['Q4 Launch', 'Black Friday', 'Holiday Special', 'Welcome Series'].map((campaign, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-primary/50 rounded-lg">
                <div>
                  <h3 className="font-medium body-font">{campaign}</h3>
                  <p className="text-sm text-gray-500 body-font">Sent: {Math.floor(Math.random() * 30) + 1} days ago</p>
                </div>
                <div className="flex items-center">
                  <span className="text-green-400 mr-2">+{Math.floor(Math.random() * 30) + 10}%</span>
                  <TrendingUp className="h-4 w-4 text-green-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-effect p-6 rounded-2xl">
        <h2 className="text-xl font-semibold mb-6 heading-font">Recent Marketing Activity</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary-light/30">
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Campaign</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Status</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Opens</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Clicks</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">CTR</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Product Launch', status: 'Active', opens: '1,248', clicks: '156', ctr: '12.5%' },
                { name: 'Weekly Newsletter', status: 'Sent', opens: '3,456', clicks: '289', ctr: '8.4%' },
                { name: 'Webinar Invite', status: 'Scheduled', opens: 'N/A', clicks: 'N/A', ctr: 'N/A' },
                { name: 'Customer Onboarding', status: 'Completed', opens: '2,147', clicks: '432', ctr: '20.1%' },
                { name: 'Holiday Promotion', status: 'Draft', opens: 'N/A', clicks: 'N/A', ctr: 'N/A' },
              ].map((campaign, index) => (
                <tr key={index} className="border-b border-primary-light/10 hover:bg-primary-light/20">
                  <td className="py-4">
                    <div className="font-medium body-font">{campaign.name}</div>
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      campaign.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                      campaign.status === 'Sent' ? 'bg-blue-500/20 text-blue-400' :
                      campaign.status === 'Scheduled' ? 'bg-yellow-500/20 text-yellow-400' :
                      campaign.status === 'Completed' ? 'bg-purple-500/20 text-purple-400' :
                      'bg-gray-500/20 text-gray-400'
                    } body-font`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="py-4 body-font">{campaign.opens}</td>
                  <td className="py-4 body-font">{campaign.clicks}</td>
                  <td className="py-4 body-font">{campaign.ctr}</td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm">View</Button>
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