// /src/app/dashboard/marketing/campaigns/new/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { campaignService } from '@/lib/services/campaign.service';
import { ArrowLeft, Calendar, DollarSign, Users, Mail, Clock } from 'lucide-react';
import Link from 'next/link';

export default function NewCampaignPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    type: 'email' as 'email' | 'social' | 'lead_gen' | 'newsletter',
    status: 'draft' as 'draft' | 'scheduled' | 'active',
    startDate: '',
    endDate: '',
    budget: '',
    description: '',
    targetAudience: [] as string[],
    tags: [] as string[],
  });

  // Audience options
  const audienceOptions = [
    'All Contacts',
    'High Value Leads',
    'Recent Customers', 
    'Inactive Subscribers',
    'Sales Qualified Leads',
    'Marketing Qualified Leads'
  ];

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle audience selection
  const handleAudienceToggle = (audience: string) => {
    setFormData(prev => ({
      ...prev,
      targetAudience: prev.targetAudience.includes(audience)
        ? prev.targetAudience.filter(a => a !== audience)
        : [...prev.targetAudience, audience]
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      setError('You must be logged in to create a campaign');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Get company ID - adjust based on your user object
      const companyId = (user as any).companyId;
      
      if (!companyId) {
        throw new Error('Company ID not found. Please complete your profile.');
      }

      // Prepare campaign data
      const campaignData = {
        name: formData.name,
        description: formData.description,
        type: formData.type,
        status: formData.status,
        budget: formData.budget ? Number(formData.budget) : undefined,
        startDate: formData.startDate ? new Date(formData.startDate) : undefined,
        endDate: formData.endDate ? new Date(formData.endDate) : undefined,
        targetAudience: formData.targetAudience,
        tags: formData.tags,
        companyId: companyId,
        // Initialize empty stats
        stats: {
          sent: 0,
          opens: 0,
          clicks: 0,
          openRate: 0,
          clickRate: 0
        }
      };

      console.log('Creating campaign with data:', campaignData);
      
      // Create the campaign
      const newCampaign = await campaignService.createCampaign(campaignData);
      
      console.log('Campaign created successfully:', newCampaign);
      
      // Redirect to campaigns list
      router.push('/dashboard/marketing/campaigns');
      router.refresh(); // Refresh to show new campaign
      
    } catch (err: any) {
      console.error('Error creating campaign:', err);
      setError(err.message || 'Failed to create campaign. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Calculate campaign duration
  const calculateDuration = () => {
    if (!formData.startDate || !formData.endDate) return 0;
    
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link 
          href="/dashboard/marketing/campaigns"
          className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Campaigns
        </Link>
        
        <h1 className="text-3xl font-bold text-white">Create New Campaign</h1>
        <p className="text-gray-400 mt-2">
          Set up a new marketing campaign to reach your audience
        </p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6">
          <p className="text-red-400">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Campaign Details Card */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <Mail className="h-5 w-5 mr-2 text-orange-500" />
                Campaign Details
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Campaign Name *
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Q2 Product Launch, Holiday Sale, Newsletter #1"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe the purpose and goals of this campaign..."
                    rows={3}
                    className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Campaign Type *
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent"
                      required
                    >
                      <option value="email">Email Campaign</option>
                      <option value="social">Social Media</option>
                      <option value="lead_gen">Lead Generation</option>
                      <option value="newsletter">Newsletter</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Initial Status *
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent"
                      required
                    >
                      <option value="draft">Draft</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="active">Active</option>
                    </select>
                  </div>
                </div>
              </div>
            </Card>

            {/* Target Audience Card */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <Users className="h-5 w-5 mr-2 text-orange-500" />
                Target Audience
              </h2>
              
              <div className="space-y-3">
                <p className="text-sm text-gray-400 mb-4">
                  Select the audience segments you want to target with this campaign
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {audienceOptions.map((audience) => (
                    <button
                      key={audience}
                      type="button"
                      onClick={() => handleAudienceToggle(audience)}
                      className={`p-3 text-left rounded-lg border transition-colors ${
                        formData.targetAudience.includes(audience)
                          ? 'bg-orange-500/10 border-orange-500/30 text-orange-400'
                          : 'bg-gray-800/30 border-gray-700/50 text-gray-300 hover:bg-gray-800/50'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className={`h-4 w-4 rounded border mr-3 flex items-center justify-center ${
                          formData.targetAudience.includes(audience)
                            ? 'bg-orange-500 border-orange-500'
                            : 'border-gray-600'
                        }`}>
                          {formData.targetAudience.includes(audience) && (
                            <div className="h-2 w-2 bg-white rounded-sm" />
                          )}
                        </div>
                        <span>{audience}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column - Settings & Preview */}
          <div className="space-y-6">
            {/* Schedule Card */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-orange-500" />
                Schedule & Budget
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Start Date
                  </label>
                  <Input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    End Date
                  </label>
                  <Input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    className="w-full"
                  />
                </div>

                {formData.startDate && formData.endDate && (
                  <div className="bg-gray-800/30 rounded-lg p-3">
                    <div className="flex items-center text-sm">
                      <Clock className="h-4 w-4 mr-2 text-gray-400" />
                      <span className="text-gray-400">Duration: </span>
                      <span className="text-white ml-2">{calculateDuration()} days</span>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Budget (USD)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                    <Input
                      type="number"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      className="w-full pl-10"
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Preview Card */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-white mb-6">Campaign Preview</h2>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Type:</span>
                    <span className="text-white capitalize">{formData.type.replace('_', ' ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Status:</span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      formData.status === 'active' ? 'bg-green-500/20 text-green-400' :
                      formData.status === 'scheduled' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {formData.status.charAt(0).toUpperCase() + formData.status.slice(1)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Audience:</span>
                    <span className="text-white">{formData.targetAudience.length} segments</span>
                  </div>
                  {formData.budget && (
                    <div className="flex justify-between">
                      <span className="text-gray-400">Budget:</span>
                      <span className="text-white">
                        ${Number(formData.budget).toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="sticky top-6 space-y-3">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={loading}
              >
                {loading ? 'Creating Campaign...' : 'Create Campaign'}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => router.push('/dashboard/marketing/campaigns')}
                disabled={loading}
              >
                Cancel
              </Button>
              
              <div className="text-xs text-gray-500 text-center pt-2">
                <p>You can edit all settings after creation</p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}