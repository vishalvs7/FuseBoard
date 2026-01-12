'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { 
  CheckCircle, XCircle, Link, Mail, 
  RefreshCw, Database, Shield, Zap, Key 
} from 'lucide-react';

export default function BrevoSettingsPage() {
  const [apiKey, setApiKey] = useState('');
  const [connected, setConnected] = useState(false);
  const [syncing, setSyncing] = useState(false);

  const handleConnect = () => {
    setSyncing(true);
    setTimeout(() => {
      setConnected(true);
      setSyncing(false);
    }, 2000);
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => setSyncing(false), 3000);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Brevo Settings</h1>
          <p className="text-gray-400 body-font">Connect your Brevo account to sync email campaigns and contacts</p>
        </div>
        <div className="flex items-center gap-2">
          {connected ? (
            <>
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span className="text-green-400 font-medium body-font">Connected</span>
            </>
          ) : (
            <>
              <XCircle className="h-5 w-5 text-yellow-400" />
              <span className="text-yellow-400 font-medium body-font">Not Connected</span>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Connection Card */}
        <div className="lg:col-span-2">
          <div className="glass-effect p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Mail className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <h2 className="text-xl font-semibold heading-font">Brevo Integration</h2>
                <p className="text-gray-400 text-sm body-font">Sync campaigns, contacts, and analytics</p>
              </div>
            </div>

            {!connected ? (
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-4 body-font">Enter Your Brevo API Key</h3>
                  <Input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="xkeysib-xxxxxxxxxxxxxxxxxxxxxxxxxx"
                    leftIcon={<Key className="h-5 w-5" />}
                    helperText="Find your API key in Brevo → Settings → API & Integration"
                  />
                </div>
                <Button 
                  variant="primary" 
                  onClick={handleConnect}
                  loading={syncing}
                  icon={<Link className="h-4 w-4" />}
                >
                  Connect Brevo Account
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <div>
                        <p className="font-medium body-font">Successfully Connected</p>
                        <p className="text-sm text-gray-400 body-font">Last synced: 2 hours ago</p>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleSync}
                      loading={syncing}
                      icon={<RefreshCw className="h-4 w-4" />}
                    >
                      Sync Now
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-primary/50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Database className="h-4 w-4 text-blue-400" />
                      <span className="font-medium body-font">Contacts Synced</span>
                    </div>
                    <p className="text-2xl font-bold">1,248</p>
                  </div>
                  <div className="p-4 bg-primary/50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Mail className="h-4 w-4 text-green-400" />
                      <span className="font-medium body-font">Campaigns</span>
                    </div>
                    <p className="text-2xl font-bold">42</p>
                  </div>
                </div>

                <div className="border-t border-primary-light pt-6">
                  <h3 className="font-medium mb-4 body-font">Sync Settings</h3>
                  <div className="space-y-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="rounded border-primary-light bg-primary text-accent" defaultChecked />
                      <span className="body-font">Sync contacts automatically</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="rounded border-primary-light bg-primary text-accent" defaultChecked />
                      <span className="body-font">Track email opens and clicks</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="rounded border-primary-light bg-primary text-accent" />
                      <span className="body-font">Sync unsubscribed contacts</span>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Benefits Sidebar */}
        <div className="space-y-6">
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="text-lg font-semibold mb-4 heading-font">Benefits</h3>
            <ul className="space-y-4">
              {[
                { icon: '📊', text: 'Campaign performance analytics' },
                { icon: '🔄', text: 'Real-time contact sync' },
                { icon: '🎯', text: 'Lead scoring from email engagement' },
                { icon: '📈', text: 'ROI tracking per campaign' },
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-gray-300 body-font">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-effect p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-5 w-5 text-green-400" />
              <h3 className="font-semibold heading-font">Data Security</h3>
            </div>
            <p className="text-sm text-gray-400 mb-4 body-font">
              Your API key is encrypted and never stored in plain text. We only request read access to your campaigns and contacts.
            </p>
            <Button variant="ghost" size="sm" className="w-full">
              <Zap className="h-4 w-4 mr-2" />
              View API Permissions
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}