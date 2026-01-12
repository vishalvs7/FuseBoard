'use client';

import { useAuth } from '@/lib/context/AuthContext';
import { BarChart3, Mail, Users, TrendingUp } from 'lucide-react';
import  StatsCard  from '@/components/ui/StatsCard';
import  Button  from '@/components/ui/Button';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div>
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 heading-font">
          Welcome back, {user?.displayName || user?.email?.split('@')[0] || 'User'}! 👋
        </h1>
        <p className="text-gray-400 body-font">
          Here's what's happening with your marketing and sales today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Website Visitors"
          value="1,248"
          change={12.5}
          icon={<BarChart3 className="h-5 w-5" />}
          description="Today"
        />
        <StatsCard
          title="Email Opens"
          value="856"
          change={8.2}
          icon={<Mail className="h-5 w-5" />}
          description="Last campaign"
        />
        <StatsCard
          title="New Leads"
          value="42"
          change={-3.1}
          icon={<Users className="h-5 w-5" />}
          description="This week"
        />
        <StatsCard
          title="Pipeline Value"
          value="$24.8K"
          change={15.7}
          icon={<TrendingUp className="h-5 w-5" />}
          description="Active deals"
        />
      </div>

      {/* Setup Instructions */}
      <div className="glass-effect p-8 rounded-2xl border border-primary-light mb-8">
        <h2 className="text-2xl font-bold mb-4 heading-font">Get Started with FuseBoard</h2>
        <p className="text-gray-300 mb-6 body-font">
          Connect your tools to start seeing unified analytics.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-primary-light/30 rounded-xl">
            <div className="flex items-center mb-4">
              <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center mr-4">
                <span className="text-accent font-bold">1</span>
              </div>
              <h3 className="font-semibold heading-font">Add Tracking Script</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4 body-font">
              Add our script to your website to track visitor behavior.
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Get Script
            </Button>
          </div>
          
          <div className="p-6 bg-primary-light/30 rounded-xl">
            <div className="flex items-center mb-4">
              <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center mr-4">
                <span className="text-accent font-bold">2</span>
              </div>
              <h3 className="font-semibold heading-font">Connect Brevo</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4 body-font">
              Connect your Brevo account to sync email campaigns.
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Connect
            </Button>
          </div>
          
          <div className="p-6 bg-primary-light/30 rounded-xl">
            <div className="flex items-center mb-4">
              <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center mr-4">
                <span className="text-accent font-bold">3</span>
              </div>
              <h3 className="font-semibold heading-font">Import Contacts</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4 body-font">
              Import your existing contacts or start adding new ones.
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Import
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-effect p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4 heading-font">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-primary-light/30">
              <div>
                <p className="font-medium body-font">Website tracking script installed</p>
                <p className="text-sm text-gray-500 body-font">2 hours ago</p>
              </div>
              <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                Complete
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-primary-light/30">
              <div>
                <p className="font-medium body-font">Brevo integration pending</p>
                <p className="text-sm text-gray-500 body-font">Not started</p>
              </div>
              <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
                Pending
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium body-font">First contact import</p>
                <p className="text-sm text-gray-500 body-font">Ready to start</p>
              </div>
              <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                Next
              </span>
            </div>
          </div>
        </div>
        
        <div className="glass-effect p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4 heading-font">Quick Links</h3>
          <div className="space-y-3">
            <Button variant="ghost" className="w-full justify-start">
              View Marketing Analytics
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              Check Sales Pipeline
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              Manage Contacts
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              Configure Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}