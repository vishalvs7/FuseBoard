// /src/app/dashboard/sales/deals/new/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { dealService } from '@/lib/services/deal.service';
import { contactService } from '@/lib/services/contact.service';
import type { Deal, Contact } from '@/types';
import { 
  ArrowLeft, 
  DollarSign, 
  User, 
  Building, 
  Calendar,
  TrendingUp,
  Percent,
  FileText,
  Users
} from 'lucide-react';
import Link from 'next/link';

// Pipeline stages
const PIPELINE_STAGES = [
  { id: 'lead', name: 'Lead', probability: 10 },
  { id: 'qualified', name: 'Qualified', probability: 25 },
  { id: 'proposal', name: 'Proposal', probability: 50 },
  { id: 'negotiation', name: 'Negotiation', probability: 75 },
  { id: 'closed_won', name: 'Won', probability: 100 },
  { id: 'closed_lost', name: 'Lost', probability: 0 }
];

export default function NewDealPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [contactsLoading, setContactsLoading] = useState(false);
  const [error, setError] = useState('');
  const [contacts, setContacts] = useState<Contact[]>([]);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    stage: 'lead' as Deal['stage'],
    amount: '',
    probability: 25,
    expectedClose: '',
    contactId: '',
    contactName: '',
    contactEmail: '',
    companyName: '',
    description: '',
    notes: '',
  });

  // Load contacts for dropdown
  useEffect(() => {
    if (!user) return;

    const loadContacts = async () => {
      try {
        setContactsLoading(true);
        const companyId = (user as any).companyId;
        
        if (!companyId) return;
        
        const contactsResponse = await contactService.getContactsByCompany(companyId, { 
          limit: 100 
        });
        setContacts(contactsResponse.items || []);
        
      } catch (err) {
        console.error('Error loading contacts:', err);
      } finally {
        setContactsLoading(false);
      }
    };

    loadContacts();
  }, [user]);

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle contact selection
  const handleContactSelect = (contactId: string) => {
    const selectedContact = contacts.find(c => c.id === contactId);
    if (selectedContact) {
      setFormData(prev => ({
        ...prev,
        contactId: selectedContact.id,
        contactName: `${selectedContact.firstName || ''} ${selectedContact.lastName || ''}`.trim() || selectedContact.email,
        contactEmail: selectedContact.email,
        companyName: selectedContact.company || ''
      }));
    }
  };

  // Handle stage change with auto-probability
  const handleStageChange = (stage: string) => {
    const stageConfig = PIPELINE_STAGES.find(s => s.id === stage);
    setFormData(prev => ({
      ...prev,
      stage: stage as Deal['stage'],
      probability: stageConfig?.probability || 25
    }));
  };

  // Handle probability change
  const handleProbabilityChange = (value: number) => {
    // Auto-select stage based on probability
    let autoStage = 'lead';
    if (value === 0) autoStage = 'closed_lost';
    else if (value === 100) autoStage = 'closed_won';
    else if (value >= 75) autoStage = 'negotiation';
    else if (value >= 50) autoStage = 'proposal';
    else if (value >= 25) autoStage = 'qualified';
    
    setFormData(prev => ({
      ...prev,
      probability: value,
      stage: autoStage as Deal['stage']
    }));
  };

  // Calculate expected value
  const calculateExpectedValue = () => {
    const amount = parseFloat(formData.amount) || 0;
    const probability = formData.probability || 0;
    return amount * (probability / 100);
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      setError('You must be logged in to create a deal');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Get company ID
      const companyId = (user as any).companyId;
      
      if (!companyId) {
        throw new Error('Company ID not found. Please complete your profile.');
      }

      // Prepare deal data
      const dealData = {
        name: formData.name,
        stage: formData.stage,
        amount: formData.amount ? Number(formData.amount) : 0,
        probability: formData.probability,
        expectedClose: formData.expectedClose ? new Date(formData.expectedClose) : undefined,
        contactId: formData.contactId || undefined,
        contactName: formData.contactName || undefined,
        contactEmail: formData.contactEmail || undefined,
        companyName: formData.companyName || undefined,
        description: formData.description || undefined,
        notes: formData.notes || undefined,
        companyId: companyId
      };

      console.log('Creating deal with data:', dealData);
      
      // Create the deal
      const newDeal = await dealService.createDeal(dealData);
      
      console.log('Deal created successfully:', newDeal);
      
      // Redirect to deals list
      router.push('/dashboard/sales/deals');
      router.refresh();
      
    } catch (err: any) {
      console.error('Error creating deal:', err);
      setError(err.message || 'Failed to create deal. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link 
          href="/dashboard/sales/deals"
          className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Pipeline
        </Link>
        
        <h1 className="text-3xl font-bold text-white">Create New Deal</h1>
        <p className="text-gray-400 mt-2">
          Add a new deal to your sales pipeline and track its progress
        </p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6">
          <p className="text-red-400">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Deal Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Deal Information Card */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <DollarSign className="h-5 w-5 mr-2 text-orange-500" />
                Deal Information
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Deal Name *
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Enterprise Contract, Product License, Service Agreement"
                    required
                    className="w-full"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Deal Amount *
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                      <Input
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleInputChange}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        required
                        className="w-full pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Expected Close Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                      <Input
                        type="date"
                        name="expectedClose"
                        value={formData.expectedClose}
                        onChange={handleInputChange}
                        className="w-full pl-10"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe the deal, requirements, and key details..."
                    rows={3}
                    className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent"
                  />
                </div>
              </div>
            </Card>

            {/* Contact Information Card */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <Users className="h-5 w-5 mr-2 text-orange-500" />
                Contact Information
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Select Contact
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                    <select
                      value={formData.contactId}
                      onChange={(e) => handleContactSelect(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent"
                    >
                      <option value="">Select a contact...</option>
                      {contactsLoading ? (
                        <option disabled>Loading contacts...</option>
                      ) : (
                        contacts.map((contact) => (
                          <option key={contact.id} value={contact.id}>
                            {contact.firstName || contact.lastName 
                              ? `${contact.firstName || ''} ${contact.lastName || ''}`.trim()
                              : contact.email
                            } {contact.company ? `(${contact.company})` : ''}
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                  {contacts.length === 0 && !contactsLoading && (
                    <p className="text-sm text-gray-500 mt-2">
                      No contacts found. Create contacts first in the Contacts page.
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Contact Name
                    </label>
                    <Input
                      type="text"
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleInputChange}
                      placeholder="Auto-filled from contact"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Company Name
                    </label>
                    <Input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="Auto-filled from contact"
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Contact Email
                  </label>
                  <Input
                    type="email"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleInputChange}
                    placeholder="Auto-filled from contact"
                    className="w-full"
                  />
                </div>
              </div>
            </Card>

            {/* Notes Card */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-orange-500" />
                Additional Notes
              </h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Internal Notes
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Add any internal notes, next steps, or important details..."
                  rows={4}
                  className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent"
                />
              </div>
            </Card>
          </div>

          {/* Right Column - Pipeline & Actions */}
          <div className="space-y-6">
            {/* Pipeline Stage Card */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-orange-500" />
                Pipeline Stage
              </h2>
              
              <div className="space-y-4">
                {/* Stage Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Current Stage
                  </label>
                  <div className="space-y-2">
                    {PIPELINE_STAGES.map((stage) => (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => handleStageChange(stage.id)}
                        className={`w-full p-3 text-left rounded-lg border transition-colors ${
                          formData.stage === stage.id
                            ? 'bg-orange-500/10 border-orange-500/30 text-orange-400'
                            : 'bg-gray-800/30 border-gray-700/50 text-gray-300 hover:bg-gray-800/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{stage.name}</span>
                          <span className="text-sm opacity-75">{stage.probability}%</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Probability Slider */}
                <div className="pt-4 border-t border-gray-700/50">
                  <label className="block text-sm font-medium text-gray-300 mb-4">
                    Win Probability: <span className="text-orange-500">{formData.probability}%</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={formData.probability}
                    onChange={(e) => handleProbabilityChange(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-orange-500"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>0%</span>
                    <span>25%</span>
                    <span>50%</span>
                    <span>75%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Deal Summary Card */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-white mb-6">Deal Summary</h2>
              
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Deal Value:</span>
                    <span className="text-xl font-bold text-white">
                      ${parseFloat(formData.amount || '0').toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Win Probability:</span>
                    <span className="text-lg font-semibold text-orange-500">
                      {formData.probability}%
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center pt-3 border-t border-gray-700/50">
                    <span className="text-gray-400">Expected Value:</span>
                    <span className="text-xl font-bold text-green-500">
                      ${calculateExpectedValue().toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                      })}
                    </span>
                  </div>
                </div>

                {/* Stage Display */}
                <div className="bg-gray-800/30 rounded-lg p-4">
                  <div className="text-sm text-gray-400 mb-2">Current Stage:</div>
                  <div className="flex items-center">
                    <div className={`h-8 w-full rounded-lg flex items-center justify-center ${
                      formData.stage === 'closed_won' ? 'bg-green-500/20 text-green-400' :
                      formData.stage === 'closed_lost' ? 'bg-red-500/20 text-red-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      <span className="font-medium">
                        {PIPELINE_STAGES.find(s => s.id === formData.stage)?.name || 'Lead'}
                      </span>
                    </div>
                  </div>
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
                disabled={loading || !formData.name || !formData.amount}
              >
                {loading ? 'Creating Deal...' : 'Create Deal'}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => router.push('/dashboard/sales/deals')}
                disabled={loading}
              >
                Cancel
              </Button>
              
              <div className="text-xs text-gray-500 text-center pt-2">
                <p>Deal will be added to your sales pipeline</p>
                <p className="mt-1">You can update all details later</p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}