'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { 
  Settings as SettingsIcon, User, Building, Shield, Bell,
  Globe, CreditCard, Users as UsersIcon, Database,
  Save, Upload, Download, Key, Mail
} from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [companyName, setCompanyName] = useState('Acme Corporation');
  const [timezone, setTimezone] = useState('America/New_York');
  const [currency, setCurrency] = useState('USD');

  const tabs = [
    { id: 'general', label: 'General', icon: <SettingsIcon className="h-5 w-5" /> },
    { id: 'profile', label: 'Profile', icon: <User className="h-5 w-5" /> },
    { id: 'team', label: 'Team', icon: <UsersIcon className="h-5 w-5" /> },
    { id: 'billing', label: 'Billing', icon: <CreditCard className="h-5 w-5" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="h-5 w-5" /> },
    { id: 'security', label: 'Security', icon: <Shield className="h-5 w-5" /> },
    { id: 'integrations', label: 'Integrations', icon: <Database className="h-5 w-5" /> },
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Settings</h1>
          <p className="text-gray-400 body-font">Manage your account and workspace preferences</p>
        </div>
        <Button variant="primary" icon={<Save className="h-4 w-4" />}>
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Settings Sidebar */}
        <div className="lg:col-span-1">
          <div className="glass-effect rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-primary-light">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-accent/20 flex items-center justify-center">
                  <Building className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="font-semibold body-font">{companyName}</p>
                  <p className="text-sm text-gray-500">Pro Plan • 5 members</p>
                </div>
              </div>
            </div>
            
            <nav className="p-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                    activeTab === tab.id
                      ? 'bg-accent text-primary-dark font-semibold'
                      : 'text-gray-300 hover:bg-primary-light hover:text-white'
                  }`}
                >
                  {tab.icon}
                  <span className="body-font">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <div className="glass-effect p-8 rounded-2xl">
            {activeTab === 'general' && (
              <div>
                <h2 className="text-2xl font-bold mb-6 heading-font">General Settings</h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Company Name"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      leftIcon={<Building className="h-5 w-5" />}
                    />
                    <Input
                      label="Website URL"
                      value="https://acme.com"
                      leftIcon={<Globe className="h-5 w-5" />}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2 body-font">
                        Timezone
                      </label>
                      <select
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        className="w-full p-3 bg-primary-light border border-primary-light/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                      >
                        <option value="America/New_York">Eastern Time (ET)</option>
                        <option value="America/Chicago">Central Time (CT)</option>
                        <option value="America/Denver">Mountain Time (MT)</option>
                        <option value="America/Los_Angeles">Pacific Time (PT)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2 body-font">
                        Currency
                      </label>
                      <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                        className="w-full p-3 bg-primary-light border border-primary-light/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                      >
                        <option value="USD">US Dollar (USD)</option>
                        <option value="EUR">Euro (EUR)</option>
                        <option value="GBP">British Pound (GBP)</option>
                        <option value="CAD">Canadian Dollar (CAD)</option>
                      </select>
                    </div>
                  </div>

                  <div className="border-t border-primary-light pt-6">
                    <h3 className="text-lg font-semibold mb-4 heading-font">Data & Privacy</h3>
                    <div className="space-y-4">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="rounded border-primary-light bg-primary text-accent" defaultChecked />
                        <span className="body-font">Enable data analytics tracking</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="rounded border-primary-light bg-primary text-accent" defaultChecked />
                        <span className="body-font">Share anonymous usage data</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="rounded border-primary-light bg-primary text-accent" />
                        <span className="body-font">Auto-delete old data after 12 months</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div>
                <h2 className="text-2xl font-bold mb-6 heading-font">Profile Settings</h2>
                <div className="space-y-6">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="h-24 w-24 rounded-full bg-accent/20 flex items-center justify-center">
                      <User className="h-12 w-12 text-accent" />
                    </div>
                    <div>
                      <Button variant="outline" icon={<Upload className="h-4 w-4" />} className="mb-2">
                        Upload Photo
                      </Button>
                      <p className="text-sm text-gray-500">JPG, PNG or GIF, max 2MB</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="First Name" value="John" />
                    <Input label="Last Name" value="Doe" />
                    <Input label="Email" value="john@acme.com" type="email" leftIcon={<Mail className="h-5 w-5" />} />
                    <Input label="Phone" value="(555) 123-4567" />
                  </div>

                  <div className="border-t border-primary-light pt-6">
                    <h3 className="text-lg font-semibold mb-4 heading-font">Email Preferences</h3>
                    <div className="space-y-4">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="rounded border-primary-light bg-primary text-accent" defaultChecked />
                        <span className="body-font">Weekly performance reports</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="rounded border-primary-light bg-primary text-accent" defaultChecked />
                        <span className="body-font">Campaign notifications</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="rounded border-primary-light bg-primary text-accent" defaultChecked />
                        <span className="body-font">New lead alerts</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="rounded border-primary-light bg-primary text-accent" />
                        <span className="body-font">Product updates and announcements</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h2 className="text-2xl font-bold mb-6 heading-font">Security Settings</h2>
                <div className="space-y-6">
                  <div className="p-6 bg-primary/50 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Shield className="h-6 w-6 text-green-400" />
                        <div>
                          <h3 className="font-semibold body-font">Account Security</h3>
                          <p className="text-sm text-gray-500">Last security check: Today</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
                        Secure
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-primary-light pt-6">
                    <h3 className="text-lg font-semibold mb-4 heading-font">Two-Factor Authentication</h3>
                    <div className="flex items-center justify-between p-4 bg-primary/30 rounded-lg">
                      <div>
                        <p className="font-medium body-font">2FA Status</p>
                        <p className="text-sm text-gray-500">Add an extra layer of security</p>
                      </div>
                      <Button variant="outline" icon={<Key className="h-4 w-4" />}>
                        Enable 2FA
                      </Button>
                    </div>
                  </div>

                  <div className="border-t border-primary-light pt-6">
                    <h3 className="text-lg font-semibold mb-4 heading-font">Active Sessions</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-primary/30 rounded-lg">
                        <div>
                          <p className="font-medium body-font">Current Session</p>
                          <p className="text-sm text-gray-500">Chrome • New York • Now</p>
                        </div>
                        <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
                          Active
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-primary/30 rounded-lg">
                        <div>
                          <p className="font-medium body-font">Mobile App</p>
                          <p className="text-sm text-gray-500">iOS • San Francisco • 2 hours ago</p>
                        </div>
                        <Button variant="ghost" size="sm" className="text-red-400">
                          Revoke
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Add other tab content similarly... */}
            
            <div className="mt-8 pt-8 border-t border-primary-light">
              <div className="flex justify-between">
                <Button variant="outline" icon={<Download className="h-4 w-4" />}>
                  Export Data
                </Button>
                <div className="flex gap-3">
                  <Button variant="outline" className="text-red-400 border-red-400/20 hover:bg-red-400/10">
                    Cancel
                  </Button>
                  <Button variant="primary" icon={<Save className="h-4 w-4" />}>
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}