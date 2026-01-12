'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { 
  HelpCircle, MessageSquare, BookOpen, Video, 
  FileText, Users, Mail, Phone, ChevronRight,
  Search, ExternalLink, Star, Clock, CheckCircle
} from 'lucide-react';

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('general');

  const categories = [
    { id: 'general', label: 'Getting Started', icon: <HelpCircle className="h-5 w-5" />, count: 12 },
    { id: 'marketing', label: 'Marketing Features', icon: <BookOpen className="h-5 w-5" />, count: 24 },
    { id: 'sales', label: 'Sales Features', icon: <Users className="h-5 w-5" />, count: 18 },
    { id: 'integrations', label: 'Integrations', icon: <CheckCircle className="h-5 w-5" />, count: 8 },
    { id: 'billing', label: 'Billing & Plans', icon: <FileText className="h-5 w-5" />, count: 6 },
    { id: 'troubleshooting', label: 'Troubleshooting', icon: <MessageSquare className="h-5 w-5" />, count: 15 },
  ];

  const articles = [
    { id: 1, title: 'How to set up your first campaign', category: 'marketing', readTime: '5 min', popularity: 95 },
    { id: 2, title: 'Connecting Brevo to FuseBoard', category: 'integrations', readTime: '10 min', popularity: 88 },
    { id: 3, title: 'Understanding your sales pipeline', category: 'sales', readTime: '7 min', popularity: 92 },
    { id: 4, title: 'Tracking script installation guide', category: 'marketing', readTime: '8 min', popularity: 85 },
    { id: 5, title: 'Managing user permissions and roles', category: 'general', readTime: '6 min', popularity: 78 },
    { id: 6, title: 'Exporting reports and data', category: 'general', readTime: '4 min', popularity: 90 },
  ];

  const popularQuestions = [
    'How do I reset my password?',
    'Can I use multiple Brevo accounts?',
    'How often does data sync?',
    'Where can I find my API key?',
    'How to create custom reports?',
    'Is there a mobile app?',
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Help & Support</h1>
          <p className="text-gray-400 body-font">Find answers, guides, and contact support</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={<MessageSquare className="h-4 w-4" />}>
            Live Chat
          </Button>
          <Button variant="primary" icon={<Mail className="h-4 w-4" />}>
            Contact Support
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="glass-effect p-8 rounded-2xl mb-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 heading-font">How can we help you today?</h2>
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search for help articles, guides, or FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-primary-light border border-primary-light/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-lg"
            />
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {popularQuestions.slice(0, 4).map((question, idx) => (
              <button
                key={idx}
                onClick={() => setSearchQuery(question)}
                className="px-4 py-2 bg-primary-light text-gray-300 rounded-lg hover:bg-primary-light/80 hover:text-white transition-colors text-sm body-font"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Categories */}
        <div className="lg:col-span-2">
          <div className="glass-effect p-6 rounded-2xl mb-8">
            <h2 className="text-xl font-semibold mb-6 heading-font">Browse by Category</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`p-4 rounded-xl text-left transition-all ${
                    activeCategory === category.id
                      ? 'bg-accent text-primary-dark'
                      : 'bg-primary-light text-gray-300 hover:bg-primary-light/80 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-lg ${
                      activeCategory === category.id ? 'bg-primary-dark/20' : 'bg-accent/10'
                    }`}>
                      {category.icon}
                    </div>
                    <span className="text-sm text-gray-500 body-font">{category.count} articles</span>
                  </div>
                  <h3 className="font-semibold mb-2 body-font">{category.label}</h3>
                  <div className="flex items-center text-sm">
                    <span className={activeCategory === category.id ? 'text-primary-dark/80' : 'text-gray-500'}>
                      Browse articles
                    </span>
                    <ChevronRight className={`h-4 w-4 ml-1 ${
                      activeCategory === category.id ? 'text-primary-dark/80' : 'text-gray-500'
                    }`} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Popular Articles */}
          <div className="glass-effect p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold heading-font">Popular Articles</h2>
              <Button variant="ghost" size="sm">
                View All
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
            <div className="space-y-4">
              {articles.map((article) => (
                <div key={article.id} className="p-4 bg-primary/50 rounded-xl hover:bg-primary/80 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold mb-2 body-font">{article.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {article.readTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-4 w-4" />
                          {article.popularity}% helpful
                        </span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          categories.find(c => c.id === article.category)?.id === 'marketing' ? 'bg-blue-500/20 text-blue-400' :
                          categories.find(c => c.id === article.category)?.id === 'sales' ? 'bg-green-500/20 text-green-400' :
                          'bg-purple-500/20 text-purple-400'
                        }`}>
                          {categories.find(c => c.id === article.category)?.label}
                        </span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" icon={<ExternalLink className="h-4 w-4" />}>
                      Read
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Support Options */}
        <div className="space-y-6">
          {/* Contact Support */}
          <div className="glass-effect p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-6 heading-font">Contact Support</h2>
            <div className="space-y-4">
              <div className="p-4 bg-primary/50 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-green-500/20">
                    <MessageSquare className="h-6 w-6 text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold body-font">Live Chat</h3>
                    <p className="text-sm text-gray-500">Available 24/7</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Start Chat
                </Button>
              </div>

              <div className="p-4 bg-primary/50 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-blue-500/20">
                    <Mail className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold body-font">Email Support</h3>
                    <p className="text-sm text-gray-500">Typically replies in 2 hours</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Send Email
                </Button>
              </div>

              <div className="p-4 bg-primary/50 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-purple-500/20">
                    <Phone className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold body-font">Phone Support</h3>
                    <p className="text-sm text-gray-500">Mon-Fri, 9AM-6PM EST</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Call Now
                </Button>
              </div>
            </div>
          </div>

          {/* Video Tutorials */}
          <div className="glass-effect p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-accent/20">
                <Video className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h2 className="text-xl font-semibold heading-font">Video Tutorials</h2>
                <p className="text-sm text-gray-500">Learn by watching</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                'Getting Started with FuseBoard',
                'Setting Up Your First Campaign',
                'Understanding Analytics Dashboard',
                'Integrating with Brevo',
              ].map((title, idx) => (
                <button
                  key={idx}
                  className="w-full text-left p-3 bg-primary/50 rounded-lg hover:bg-primary/80 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="body-font">{title}</span>
                    <Play className="h-4 w-4 text-gray-500" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* System Status */}
          <div className="glass-effect p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-6 heading-font">System Status</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="body-font">All Systems</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
                  Operational
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="body-font">API</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
                  99.9% Uptime
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="body-font">Data Sync</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
                  Normal
                </span>
              </div>
              <Button variant="outline" className="w-full" icon={<ExternalLink className="h-4 w-4" />}>
                View Status Page
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Need to add Play icon import
const Play = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);