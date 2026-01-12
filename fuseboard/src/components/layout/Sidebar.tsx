'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Home, BarChart3, Settings, Users, 
  TrendingUp, Mail, Globe, Code, 
  LogOut, Sparkles, Shield, FileText,
  Zap, Bell, HelpCircle, Calendar
} from 'lucide-react';
import { signOut } from '@/lib/services/auth.service';
import { useAuth } from '@/lib/context/AuthContext';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  const marketingLinks = [
    { 
      href: '/dashboard/marketing', 
      label: 'Overview', 
      icon: <Home size={20} />,
      active: pathname === '/dashboard/marketing'
    },
    { 
      href: '/dashboard/marketing/tracking-script', 
      label: 'Tracking Script', 
      icon: <Code size={20} />,
      active: pathname.includes('/tracking-script')
    },
    { 
      href: '/dashboard/marketing/brevo-settings', 
      label: 'Brevo Settings', 
      icon: <Mail size={20} />,
      active: pathname.includes('/brevo-settings')
    },
    { 
      href: '/dashboard/marketing/analytics', 
      label: 'Analytics', 
      icon: <BarChart3 size={20} />,
      active: pathname.includes('/analytics')
    },
    { 
      href: '/dashboard/marketing/campaigns', 
      label: 'Campaigns', 
      icon: <Zap size={20} />,
      active: pathname.includes('/campaigns')
    },
    { 
      href: '/dashboard/marketing/reports', 
      label: 'Reports', 
      icon: <FileText size={20} />,
      active: pathname.includes('/reports')
    },
  ];

  const salesLinks = [
    { 
      href: '/dashboard/sales', 
      label: 'Pipeline', 
      icon: <TrendingUp size={20} />,
      active: pathname === '/dashboard/sales'
    },
    { 
      href: '/dashboard/sales/contacts', 
      label: 'Contacts', 
      icon: <Users size={20} />,
      active: pathname.includes('/contacts')
    },
    { 
      href: '/dashboard/sales/activities', 
      label: 'Activities', 
      icon: <Globe size={20} />,
      active: pathname.includes('/activities')
    },
    { 
      href: '/dashboard/sales/deals', 
      label: 'Deals', 
      icon: <Calendar size={20} />,
      active: pathname.includes('/deals')
    },
  ];

  const settingsLinks = [
    { 
      href: '/dashboard/settings', 
      label: 'Settings', 
      icon: <Settings size={20} />,
      active: pathname.includes('/settings')
    },
    { 
      href: '/dashboard/notifications', 
      label: 'Notifications', 
      icon: <Bell size={20} />,
      active: pathname.includes('/notifications')
    },
    { 
      href: '/dashboard/help', 
      label: 'Help & Support', 
      icon: <HelpCircle size={20} />,
      active: pathname.includes('/help')
    },
  ];

  const handleLogout = async () => {
    try {
      await signOut();
      router.push('/auth/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="w-64 bg-primary-dark text-white min-h-screen flex flex-col border-r border-primary-light">
      {/* Logo and Brand */}
      <div className="p-6 border-b border-primary-light">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-accent" />
          </div>
          <div>
            <h1 className="text-xl font-bold heading-font">
              Fuse<span className="text-accent">Board</span>
            </h1>
            <p className="text-xs text-gray-400 body-font">Dashboard</p>
          </div>
        </div>
        
        {/* User Info */}
        <div className="mt-6 pt-6 border-t border-primary-light/50">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
              <span className="text-accent font-semibold">
                {user?.email?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate body-font">
                {user?.displayName || user?.email?.split('@')[0] || 'User'}
              </p>
              <p className="text-xs text-gray-400 truncate body-font">
                {user?.email || 'No email'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Marketing Section */}
        <div>
          <h2 className="text-xs uppercase text-gray-500 font-semibold mb-3 px-3 tracking-wider body-font">
            Marketing
          </h2>
          <nav className="space-y-1">
            {marketingLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all group ${
                  link.active
                    ? 'bg-accent text-primary-dark font-semibold'
                    : 'hover:bg-primary-light text-gray-300 hover:text-white'
                }`}
              >
                <div className={`${link.active ? 'text-primary-dark' : 'text-gray-400 group-hover:text-accent'}`}>
                  {link.icon}
                </div>
                <span className="text-sm body-font">{link.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Sales Section */}
        <div>
          <h2 className="text-xs uppercase text-gray-500 font-semibold mb-3 px-3 tracking-wider body-font">
            Sales
          </h2>
          <nav className="space-y-1">
            {salesLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all group ${
                  link.active
                    ? 'bg-green-600 text-white font-semibold'
                    : 'hover:bg-primary-light text-gray-300 hover:text-white'
                }`}
              >
                <div className={`${link.active ? 'text-white' : 'text-gray-400 group-hover:text-green-400'}`}>
                  {link.icon}
                </div>
                <span className="text-sm body-font">{link.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Settings Section */}
        <div>
          <h2 className="text-xs uppercase text-gray-500 font-semibold mb-3 px-3 tracking-wider body-font">
            Settings
          </h2>
          <nav className="space-y-1">
            {settingsLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all group ${
                  link.active
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'hover:bg-primary-light text-gray-300 hover:text-white'
                }`}
              >
                <div className={`${link.active ? 'text-white' : 'text-gray-400 group-hover:text-blue-400'}`}>
                  {link.icon}
                </div>
                <span className="text-sm body-font">{link.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Upgrade Banner */}
        <div className="mt-8 mx-3 p-4 rounded-lg bg-gradient-to-r from-accent/20 to-blue-500/20 border border-accent/30">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-accent" />
            <div>
              <p className="text-sm font-medium body-font">Pro Plan</p>
              <p className="text-xs text-gray-400 body-font">Unlock all features</p>
            </div>
          </div>
          <button className="mt-3 w-full py-2 bg-accent text-primary-dark text-sm font-semibold rounded-lg hover:bg-accent-light transition-colors body-font">
            Upgrade Now
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-primary-light">
        <button
          onClick={handleLogout}
          className="flex items-center justify-center space-x-3 px-4 py-2.5 rounded-lg hover:bg-primary-light text-gray-300 hover:text-white w-full transition-colors group"
        >
          <LogOut className="h-5 w-5 text-gray-400 group-hover:text-red-400" />
          <span className="text-sm body-font">Logout</span>
        </button>
        <div className="mt-4 pt-4 border-t border-primary-light/50">
          <p className="text-xs text-center text-gray-500 body-font">
            v1.0.0 • FuseBoard
          </p>
        </div>
      </div>
    </div>
  );
}