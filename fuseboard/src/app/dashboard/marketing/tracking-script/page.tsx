'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { Copy, Check, Code, Globe, Shield, Zap } from 'lucide-react';

export default function TrackingScriptPage() {
  const [copied, setCopied] = useState(false);
  
  const trackingScript = `<script>
  (function(f,u,s,e,b,o,a,r,d){
    a=u.createElement(s);a.async=1;a.src=e;
    r=u.getElementsByTagName(s)[0];r.parentNode.insertBefore(a,r);
  })(window,document,'script','https://track.fuseboard.com/v1.js','FuseBoard');
</script>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(trackingScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Tracking Script</h1>
          <p className="text-gray-400 body-font">Add our script to your website to track visitor behavior</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-green-400 text-sm font-medium body-font">Ready to Install</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Script Card */}
        <div className="lg:col-span-2">
          <div className="glass-effect p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold heading-font">Your Tracking Script</h2>
              <Button 
                onClick={handleCopy} 
                variant={copied ? "primary" : "outline"}
                icon={copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              >
                {copied ? 'Copied!' : 'Copy Script'}
              </Button>
            </div>
            
            <div className="mb-6">
              <p className="text-gray-300 mb-4 body-font">
                Copy and paste this script before the closing <code className="bg-primary-light px-2 py-1 rounded">&lt;/body&gt;</code> tag on every page of your website.
              </p>
              <div className="relative">
                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="text-gray-500 hover:text-white">
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
                <pre className="bg-primary-dark text-gray-300 p-6 rounded-lg overflow-x-auto text-sm font-mono border border-primary-light">
                  {trackingScript}
                </pre>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-400 body-font">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                <span>Lightweight (2KB)</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                <span>Real-time Tracking</span>
              </div>
            </div>
          </div>
        </div>

        {/* Installation Guide */}
        <div className="space-y-6">
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="text-lg font-semibold mb-4 heading-font">Installation Guide</h3>
            <ol className="space-y-4">
              {[
                'Copy the script above',
                'Paste before </body> tag',
                'Save and publish your site',
                'Verify installation below'
              ].map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-accent text-sm font-bold">{index + 1}</span>
                  </div>
                  <span className="text-gray-300 body-font">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="text-lg font-semibold mb-4 heading-font">Verification</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-300 body-font">Script Detected</span>
                <span className="text-yellow-400 font-medium body-font">Pending</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300 body-font">Data Receiving</span>
                <span className="text-yellow-400 font-medium body-font">Waiting</span>
              </div>
              <Button variant="outline" className="w-full">
                <Code className="h-4 w-4 mr-2" />
                Verify Installation
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* What We Track */}
      <div className="glass-effect p-6 rounded-2xl">
        <h2 className="text-xl font-semibold mb-6 heading-font">What We Track</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Page Views', desc: 'Which pages visitors view', icon: '📄' },
            { title: 'Session Duration', desc: 'Time spent on site', icon: '⏱️' },
            { title: 'Referral Sources', desc: 'Where traffic comes from', icon: '🔗' },
            { title: 'Conversion Events', desc: 'Form submissions, clicks', icon: '🎯' },
            { title: 'Device Info', desc: 'Desktop, mobile, tablet', icon: '📱' },
            { title: 'Geolocation', desc: 'Country, city-level data', icon: '📍' },
            { title: 'UTM Parameters', desc: 'Campaign tracking', icon: '🏷️' },
            { title: 'Bounce Rate', desc: 'Single-page sessions', icon: '↩️' },
          ].map((item, index) => (
            <div key={index} className="p-4 bg-primary/50 rounded-lg">
              <div className="text-2xl mb-2">{item.icon}</div>
              <h4 className="font-medium mb-1 body-font">{item.title}</h4>
              <p className="text-sm text-gray-500 body-font">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}