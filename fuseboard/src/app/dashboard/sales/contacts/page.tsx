'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { contactService, firestoreService } from '@/lib/services';
import type { Contact, UserProfile } from '@/types';
import { 
  Search, 
  Filter, 
  Plus, 
  Mail, 
  Phone, 
  Building, 
  MoreVertical,
  Edit,
  Trash2,
  User,
  Calendar
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function ContactsPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  
  // New contact form state
  const [newContact, setNewContact] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    company: '',
    status: 'lead' as Contact['status'],
    source: 'manual' as Contact['source'],
    tags: [] as string[]
  });

  // Load contacts
  useEffect(() => {
    if (!user) return;

    const loadContacts = async () => {
      try {
        setLoading(true);
        
        // Get user profile to find company
        const allUserProfiles = await firestoreService.getAll<UserProfile>('users');
        const profile = allUserProfiles.find(userProfile => userProfile.email === user.email);
        
        if (!profile) {
          setError('User profile not found');
          return;
        }

        // Get contacts for company
        const contactsResponse = await contactService.getContactsByCompany(profile.companyId, { 
          limit: 100 
        });
        
        setContacts(contactsResponse.items);
        setFilteredContacts(contactsResponse.items);
      } catch (err: any) {
        console.error('Error loading contacts:', err);
        setError('Failed to load contacts');
      } finally {
        setLoading(false);
      }
    };

    loadContacts();
  }, [user]);

  // Apply filters
  useEffect(() => {
    let result = contacts;

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(contact =>
        contact.email.toLowerCase().includes(term) ||
        contact.firstName?.toLowerCase().includes(term) ||
        contact.lastName?.toLowerCase().includes(term) ||
        contact.company?.toLowerCase().includes(term)
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      result = result.filter(contact => contact.status === statusFilter);
    }

    setFilteredContacts(result);
  }, [contacts, searchTerm, statusFilter]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleStatusFilter = (status: string) => {
    setStatusFilter(status);
  };

 const handleAddContact = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    // Get user profile to find company
    const allUserProfiles = await firestoreService.getAll<UserProfile>('users');
    const profile = allUserProfiles.find(userProfile => userProfile.email === user!.email);
    
    if (!profile) {
      setError('User profile not found');
      return;
    }

    // Create complete contact data with all required fields
    const contactData = {
      email: newContact.email,
      firstName: newContact.firstName,
      lastName: newContact.lastName,
      phone: newContact.phone,
      company: newContact.company,
      status: newContact.status,
      source: newContact.source,
      tags: newContact.tags,
      companyId: profile.companyId,
      // Add required fields with defaults
      marketing: {
        subscribed: true,
        totalEmailsSent: 0,
        totalOpens: 0,
        totalClicks: 0,
        score: 0
      },
      sales: {
        dealIds: []
      },
      customFields: {},
      location: undefined
    };

    await contactService.createContact(contactData);
    
    // Refresh contacts
    const contactsResponse = await contactService.getContactsByCompany(profile.companyId, { limit: 100 });
    setContacts(contactsResponse.items);
    
    // Reset form and close modal
    setNewContact({
      email: '',
      firstName: '',
      lastName: '',
      phone: '',
      company: '',
      status: 'lead',
      source: 'manual',
      tags: []
    });
    setShowAddModal(false);
    
  } catch (err: any) {
    console.error('Error adding contact:', err);
    setError('Failed to add contact: ' + err.message);
  }
};

  const handleDeleteContact = async (contactId: string) => {
    if (!confirm('Are you sure you want to delete this contact?')) return;
    
    try {
      await contactService.deleteContact(contactId);
      
      // Update local state
      setContacts(contacts.filter(contact => contact.id !== contactId));
    } catch (err: any) {
      console.error('Error deleting contact:', err);
      setError('Failed to delete contact');
    }
  };

  const getStatusColor = (status: Contact['status']) => {
    switch (status) {
      case 'lead': return 'bg-blue-500/20 text-blue-400';
      case 'prospect': return 'bg-yellow-500/20 text-yellow-400';
      case 'customer': return 'bg-green-500/20 text-green-400';
      case 'inactive': return 'bg-gray-500/20 text-gray-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getSourceIcon = (source: Contact['source']) => {
    switch (source) {
      case 'website': return '🌐';
      case 'campaign': return '📧';
      case 'manual': return '✏️';
      case 'import': return '📥';
      case 'referral': return '🤝';
      default: return '📋';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading contacts...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Contacts</h1>
          <p className="text-gray-400">
            Manage your leads, prospects, and customers
          </p>
        </div>
        
        <div className="mt-4 md:mt-0">
          <Button 
            variant="primary" 
            size="lg"
            onClick={() => setShowAddModal(true)}
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Contact
          </Button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
          <p className="text-red-400">{error}</p>
        </div>
      )}

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-800/30 backdrop-blur-lg rounded-xl p-4 border border-gray-700/50">
          <div className="text-2xl font-bold text-white mb-1">{contacts.length}</div>
          <div className="text-sm text-gray-400">Total Contacts</div>
        </div>
        <div className="bg-gray-800/30 backdrop-blur-lg rounded-xl p-4 border border-gray-700/50">
          <div className="text-2xl font-bold text-white mb-1">
            {contacts.filter(c => c.status === 'lead').length}
          </div>
          <div className="text-sm text-gray-400">Leads</div>
        </div>
        <div className="bg-gray-800/30 backdrop-blur-lg rounded-xl p-4 border border-gray-700/50">
          <div className="text-2xl font-bold text-white mb-1">
            {contacts.filter(c => c.status === 'prospect').length}
          </div>
          <div className="text-sm text-gray-400">Prospects</div>
        </div>
        <div className="bg-gray-800/30 backdrop-blur-lg rounded-xl p-4 border border-gray-700/50">
          <div className="text-2xl font-bold text-white mb-1">
            {contacts.filter(c => c.status === 'customer').length}
          </div>
          <div className="text-sm text-gray-400">Customers</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/50 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
              <Input
                type="text"
                placeholder="Search contacts..."
                value={searchTerm}
                onChange={handleSearch}
                className="pl-12"
              />
            </div>
          </div>

          {/* Status Filters */}
          <div className="flex gap-2">
            <Button
              variant={statusFilter === 'all' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => handleStatusFilter('all')}
            >
              All
            </Button>
            <Button
              variant={statusFilter === 'lead' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => handleStatusFilter('lead')}
            >
              Leads
            </Button>
            <Button
              variant={statusFilter === 'prospect' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => handleStatusFilter('prospect')}
            >
              Prospects
            </Button>
            <Button
              variant={statusFilter === 'customer' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => handleStatusFilter('customer')}
            >
              Customers
            </Button>
          </div>
        </div>
      </div>

      {/* Contacts Table */}
      <div className="bg-gray-800/30 backdrop-blur-lg rounded-2xl border border-gray-700/50 overflow-hidden">
        {filteredContacts.length === 0 ? (
          <div className="p-12 text-center">
            <User className="h-12 w-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-400 mb-2">No contacts found</h3>
            <p className="text-gray-500 mb-6">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try changing your search or filter'
                : 'Get started by adding your first contact'
              }
            </p>
            {!searchTerm && statusFilter === 'all' && (
              <Button variant="primary" onClick={() => setShowAddModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add First Contact
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700/50">
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-400">Contact</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-400">Company</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-400">Status</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-400">Source</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-400">Lead Score</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContacts.map((contact) => (
                  <tr 
                    key={contact.id} 
                    className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-orange-500/20 rounded-full flex items-center justify-center mr-3">
                          <User className="h-5 w-5 text-orange-500" />
                        </div>
                        <div>
                          <div className="font-medium text-white">
                            {contact.firstName} {contact.lastName}
                          </div>
                          <div className="text-sm text-gray-400 flex items-center">
                            <Mail className="h-3 w-3 mr-1" />
                            {contact.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <Building className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="text-gray-300">{contact.company || '—'}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(contact.status)}`}>
                        {contact.status.charAt(0).toUpperCase() + contact.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <span className="mr-2">{getSourceIcon(contact.source)}</span>
                        <span className="text-gray-300 capitalize">{contact.source}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div className="w-24 bg-gray-700 rounded-full h-2 mr-3">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
                            style={{ width: `${contact.marketing.score}%` }}
                          />
                        </div>
                        <span className="text-gray-300 font-medium">{contact.marketing.score}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <button 
                          className="p-2 hover:bg-gray-700/50 rounded-lg text-gray-400 hover:text-white transition-colors"
                          onClick={() => setEditingContact(contact)}
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          className="p-2 hover:bg-red-500/10 rounded-lg text-gray-400 hover:text-red-400 transition-colors"
                          onClick={() => handleDeleteContact(contact.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-700/50 rounded-lg text-gray-400 hover:text-white transition-colors">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Contact Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800/90 backdrop-blur-lg rounded-2xl border border-gray-700/50 w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Add New Contact</h2>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddContact}>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      value={newContact.firstName}
                      onChange={(e) => setNewContact({...newContact, firstName: e.target.value})}
                      placeholder="John"
                      required
                    />
                    <Input
                      label="Last Name"
                      value={newContact.lastName}
                      onChange={(e) => setNewContact({...newContact, lastName: e.target.value})}
                      placeholder="Doe"
                      required
                    />
                  </div>

                  <Input
                    label="Email"
                    type="email"
                    value={newContact.email}
                    onChange={(e) => setNewContact({...newContact, email: e.target.value})}
                    placeholder="john@example.com"
                    required
                  />

                  <Input
                    label="Phone"
                    value={newContact.phone}
                    onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                    placeholder="+1 (555) 123-4567"
                  />

                  <Input
                    label="Company"
                    value={newContact.company}
                    onChange={(e) => setNewContact({...newContact, company: e.target.value})}
                    placeholder="Acme Inc"
                  />

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Status
                    </label>
                    <select
                      value={newContact.status}
                      onChange={(e) => setNewContact({...newContact, status: e.target.value as Contact['status']})}
                      className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="lead">Lead</option>
                      <option value="prospect">Prospect</option>
                      <option value="customer">Customer</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Source
                    </label>
                    <select
                      value={newContact.source}
                      onChange={(e) => setNewContact({...newContact, source: e.target.value as Contact['source']})}
                      className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="website">Website</option>
                      <option value="campaign">Campaign</option>
                      <option value="manual">Manual</option>
                      <option value="import">Import</option>
                      <option value="referral">Referral</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 mt-8">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAddModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                  >
                    Add Contact
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}