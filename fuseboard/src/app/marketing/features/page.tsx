import { BarChart3, Mail, Users, Zap, Shield, GitMerge, BarChart, TrendingUp, Users as UsersIcon, Filter, Bell, Globe } from 'lucide-react';
import  Button  from '@/components/ui/Button';
import Link from 'next/link';

export default function FeaturesPage() {
  const features = [
    {
      category: 'Marketing',
      icon: <Mail className="w-8 h-8" />,
      title: 'Email Campaigns',
      description: 'Create, send, and track email campaigns with Brevo integration.',
      features: ['Drag & drop editor', 'A/B testing', 'Automated workflows', 'Real-time analytics']
    },
    {
      category: 'Sales',
      icon: <Users className="w-8 h-8" />,
      title: 'Pipeline Management',
      description: 'Visual sales pipeline with deal tracking and forecasting.',
      features: ['Custom stages', 'Probability scoring', 'Team collaboration', 'Revenue forecasting']
    },
    {
      category: 'Analytics',
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Unified Dashboard',
      description: 'See marketing and sales metrics in one place.',
      features: ['Custom reports', 'ROI tracking', 'Real-time updates', 'Export to PDF']
    },
    {
      category: 'Integration',
      icon: <GitMerge className="w-8 h-8" />,
      title: 'Brevo Connected',
      description: 'Seamless integration with Brevo email marketing.',
      features: ['Two-way sync', 'Contact management', 'Campaign import', 'Webhook support']
    },
    {
      category: 'Tracking',
      icon: <Globe className="w-8 h-8" />,
      title: 'Website Analytics',
      description: 'Track visitor behavior and conversion paths.',
      features: ['Visitor tracking', 'Lead scoring', 'UTM tracking', 'Conversion funnels']
    },
    {
      category: 'Team',
      icon: <UsersIcon className="w-8 h-8" />,
      title: 'Team Collaboration',
      description: 'Work together across marketing and sales teams.',
      features: ['Role-based access', 'Activity feeds', 'Notes & comments', '@mentions']
    }
  ];

  const benefits = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: '5x Faster',
      description: 'Reduce time switching between tools'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: '37% More Conversions',
      description: 'Better lead handoff between teams'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Enterprise Security',
      description: 'SOC 2 compliant, data encrypted at rest'
    },
    {
      icon: <Filter className="w-6 h-6" />,
      title: 'Smart Filters',
      description: 'Advanced segmentation and filtering'
    },
    {
      icon: <Bell className="w-6 h-6" />,
      title: 'Real-time Alerts',
      description: 'Get notified about important activities'
    },
    {
      icon: <BarChart className="w-6 h-6" />,
      title: 'Custom Reports',
      description: 'Build reports that matter to your business'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950">
      {/* Hero Section */}
      <div className="pt-24 pb-16 px-4 text-center">
        <h1 className="text-5xl font-bold text-white mb-6">
          Powerful features for <span className="text-orange-500">revenue teams</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Everything you need to connect marketing and sales, in one beautiful dashboard.
        </p>
      </div>

      {/* Benefits Grid */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-gray-800/20 rounded-xl p-6 border border-gray-700/30">
              <div className="text-orange-500 mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{benefit.title}</h3>
              <p className="text-gray-400">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Everything you need</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/50 hover:border-orange-500/30 transition-colors">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-orange-500/20 rounded-lg mr-4">
                  <div className="text-orange-500">{feature.icon}</div>
                </div>
                <span className="text-sm font-medium text-orange-400 px-3 py-1 bg-orange-500/10 rounded-full">
                  {feature.category}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 mb-6">{feature.description}</p>
              
              <ul className="space-y-2">
                {feature.features.map((item, idx) => (
                  <li key={idx} className="flex items-center text-gray-300">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <div className="bg-gradient-to-r from-orange-500/10 to-purple-500/10 rounded-3xl p-12 border border-gray-700/50">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to unify your marketing and sales?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of teams that use FuseBoard to break down silos and grow revenue faster.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="primary" asChild>
              <Link href="/register">Start Free Trial</Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Book a Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}