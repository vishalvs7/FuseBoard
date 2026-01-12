'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { 
  Plus, Search, Filter, Users, Mail, Phone, Building, 
  MoreVertical, Star, MessageSquare, Calendar, UserPlus,
  ChevronDown, Download, Upload
} from 'lucide-react';

export default function ContactsPage() {
  const [search, setSearch] = useState('');
  const [selectedContacts, setSelectedContacts] = useState<number[]>([]);

  const contacts = [
    { id: 1, name: 'John Smith', email: 'john@acme.com', company: 'Acme Corporation', phone: '(555) 123-4567', status: 'lead', tags: ['Hot Lead', 'Enterprise'], lastContact: '2 days ago' },
    { id: 2, name: 'Sarah Johnson', email: 'sarah@techstart.com', company: 'TechStart Inc', phone: '(555) 234-5678', status: 'contacted', tags: ['Follow-up'], lastContact: 'Yesterday' },
    { id: 3, name: 'Mike Wilson', email: 'mike@globalsolutions.com', company: 'Global Solutions', phone: '(555) 345-6789', status: 'qualified', tags: ['VIP', 'Decision Maker'], lastContact: '1 week ago' },
    { id: 4, name: 'Emily Chen', email: 'emily@innovate.co', company: 'Innovate Co', phone: '(555) 456-7890', status: 'customer', tags: ['Existing Customer'], lastContact: '3 days ago' },
    { id: 5, name: 'Robert Kim', email: 'robert@digitalfuture.com', company: 'Digital Future', phone: '(555) 567-8901', status: 'lead', tags: ['New Lead'], lastContact: 'Today' },
    { id: 6, name: 'Lisa Wang', email: 'lisa@nextgentech.com', company: 'NextGen Tech', phone: '(555) 678-9012', status: 'customer', tags: ['Enterprise', 'Renewal'], lastContact: '2 weeks ago' },
  ];

  const toggleContact = (id: number) => {
    setSelectedContacts(prev => 
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'lead': return 'bg-blue-500/20 text-blue-400';
      case 'contacted': return 'bg-yellow-500/20 text-yellow-400';
      case 'qualified': return 'bg-purple-500/20 text-purple-400';
      case 'customer': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2 heading-font">Contacts</h1>
          <p className="text-gray-400 body-font">Manage your leads and customer contacts</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={<Upload className="h-4 w-4" />}>
            Import
          </Button>
          <Button variant="primary" icon={<Plus className="h-4 w-4" />}>
            Add Contact
          </Button>
        </div>
      </div>

      {/* Stats and Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="glass-effect p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-blue-500/20">
              <Users className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">142</p>
              <p className="text-sm text-gray-500 body-font">Total Contacts</p>
            </div>
          </div>
        </div>
        
        <div className="glass-effect p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-green-500/20">
              <UserPlus className="h-6 w-6 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">24</p>
              <p className="text-sm text-gray-500 body-font">New This Month</p>
            </div>
          </div>
        </div>
        
        <div className="glass-effect p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-purple-500/20">
              <Star className="h-6 w-6 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">18</p>
              <p className="text-sm text-gray-500 body-font">Hot Leads</p>
            </div>
          </div>
        </div>
        
        <div className="glass-effect p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-accent/20">
              <MessageSquare className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold">86%</p>
              <p className="text-sm text-gray-500 body-font">Engagement Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
          <Input
            type="text"
            placeholder="Search contacts by name, email, or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={<Filter className="h-4 w-4" />}>
            Filter
            <ChevronDown className="h-4 w-4 ml-2" />
          </Button>
          <Button variant="outline" icon={<Download className="h-4 w-4" />}>
            Export
          </Button>
        </div>
      </div>

      {/* Contacts Table */}
      <div className="glass-effect p-6 rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary-light/30">
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">
                  <input
                    type="checkbox"
                    className="rounded border-primary-light bg-primary text-accent focus:ring-accent"
                  />
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Contact</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Company</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Contact Info</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Status</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Tags</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Last Contact</th>
                <th className="text-left py-3 text-sm font-medium text-gray-500 body-font">Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact.id} className="border-b border-primary-light/10 hover:bg-primary-light/20">
                  <td className="py-4">
                    <input
                      type="checkbox"
                      checked={selectedContacts.includes(contact.id)}
                      onChange={() => toggleContact(contact.id)}
                      className="rounded border-primary-light bg-primary text-accent focus:ring-accent"
                    />
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
                        <span className="text-accent font-semibold">
                          {contact.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium body-font">{contact.name}</div>
                        <div className="text-sm text-gray-500">ID: {contact.id.toString().padStart(3, '0')}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Building className="h-4 w-4 text-gray-500" />
                      <span className="body-font">{contact.company}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-gray-500" />
                        <span className="text-sm body-font">{contact.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-500">{contact.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(contact.status)} body-font`}>
                      {contact.status.charAt(0).toUpperCase() + contact.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex flex-wrap gap-1">
                      {contact.tags.map((tag, idx) => (
                        <span key={idx} className="px-2 py-1 bg-primary-light text-xs rounded body-font">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span className="body-font">{contact.lastContact}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" icon={<MessageSquare className="h-4 w-4" />}>
                        Message
                      </Button>
                      <button className="p-2 hover:bg-primary-light rounded-lg">
                        <MoreVertical className="h-5 w-5 text-gray-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bulk Actions */}
        {selectedContacts.length > 0 && (
          <div className="mt-6 pt-6 border-t border-primary-light">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-gray-300 body-font">
                  {selectedContacts.length} contact{selectedContacts.length !== 1 ? 's' : ''} selected
                </span>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Add to List
                  </Button>
                  <Button variant="outline" size="sm">
                    Export Selected
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-400 border-red-400/20 hover:bg-red-400/10">
                    Delete
                  </Button>
                </div>
              </div>
              <button
                onClick={() => setSelectedContacts([])}
                className="text-gray-500 hover:text-white text-sm body-font"
              >
                Clear selection
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Quick Add */}
      <div className="glass-effect p-6 rounded-2xl mt-8">
        <h2 className="text-xl font-semibold mb-6 heading-font">Quick Add Contact</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Input
            label="Full Name"
            placeholder="John Doe"
            leftIcon={<Users className="h-5 w-5" />}
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="john@company.com"
            leftIcon={<Mail className="h-5 w-5" />}
          />
          <Input
            label="Company"
            placeholder="Acme Corporation"
            leftIcon={<Building className="h-5 w-5" />}
          />
          <div className="flex items-end">
            <Button variant="primary" className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Contact
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}