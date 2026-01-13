// /src/app/dashboard/marketing/vault/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { 
  Upload, 
  Folder, 
  Image, 
  File, 
  Video, 
  Music,
  Search,
  Grid,
  List,
  Download,
  Trash2,
  Eye,
  Copy
} from 'lucide-react';

// Mock data structure
const assetCategories = [
  { id: 'logos', name: 'Logos', icon: <Image className="h-5 w-5" />, count: 12 },
  { id: 'brochures', name: 'Brochures', icon: <File className="h-5 w-5" />, count: 8 },
  { id: 'posters', name: 'Posters', icon: <Image className="h-5 w-5" />, count: 23 },
  { id: 'videos', name: 'Videos', icon: <Video className="h-5 w-5" />, count: 5 },
  { id: 'templates', name: 'Templates', icon: <Copy className="h-5 w-5" />, count: 15 },
  { id: 'brand', name: 'Brand Assets', icon: <Folder className="h-5 w-5" />, count: 42 },
];

const mockAssets = [
  { id: 1, name: 'Company-Logo-Primary.png', type: 'image', size: '2.4 MB', category: 'logos', uploaded: '2024-01-15' },
  { id: 2, name: 'Product-Brochure-Q1.pdf', type: 'pdf', size: '4.8 MB', category: 'brochures', uploaded: '2024-01-10' },
  { id: 3, name: 'Holiday-Sale-Poster.jpg', type: 'image', size: '3.2 MB', category: 'posters', uploaded: '2023-12-05' },
  { id: 4, name: 'Product-Demo-Video.mp4', type: 'video', size: '48.5 MB', category: 'videos', uploaded: '2024-01-12' },
  { id: 5, name: 'Email-Template-Newsletter.html', type: 'template', size: '1.2 MB', category: 'templates', uploaded: '2024-01-08' },
  { id: 6, name: 'Brand-Guidelines.pdf', type: 'pdf', size: '8.7 MB', category: 'brand', uploaded: '2024-01-03' },
];

export default function MarketingVaultPage() {
  const { user } = useAuth();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAssets, setSelectedAssets] = useState<number[]>([]);
  const [uploading, setUploading] = useState(false);

  // Filter assets
  const filteredAssets = mockAssets.filter(asset => {
    const matchesCategory = selectedCategory === 'all' || asset.category === selectedCategory;
    const matchesSearch = !searchQuery || 
      asset.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Handle file upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !user) return;

    setUploading(true);
    
    // TODO: Implement Firebase Storage upload
    // 1. Upload to Firebase Storage
    // 2. Create metadata in Firestore
    // 3. Update UI
    
    setTimeout(() => {
      setUploading(false);
      alert(`Uploaded ${files.length} file(s)`);
    }, 1500);
  };

  // Handle download
  const handleDownload = (assetId: number) => {
    const asset = mockAssets.find(a => a.id === assetId);
    if (asset) {
      alert(`Downloading: ${asset.name}`);
      // TODO: Implement actual download from Firebase Storage
    }
  };

  // Handle delete
  const handleDelete = (assetId: number) => {
    if (confirm('Are you sure you want to delete this asset?')) {
      alert(`Deleted asset ID: ${assetId}`);
      // TODO: Implement Firebase Storage delete
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Marketing Vault</h1>
          <p className="text-gray-400 mt-2">
            Store and manage all your marketing assets in one secure place
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-orange-500/20 text-orange-400' : 'bg-gray-800/50 text-gray-400'}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-orange-500/20 text-orange-400' : 'bg-gray-800/50 text-gray-400'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
          
          <label className="cursor-pointer">
            <input
              type="file"
              multiple
              className="hidden"
              onChange={handleFileUpload}
              accept="image/*,.pdf,.doc,.docx,.mp4,.mov"
            />
            <Button variant="primary" size="sm" disabled={uploading}>
              <Upload className="h-4 w-4 mr-2" />
              {uploading ? 'Uploading...' : 'Upload Assets'}
            </Button>
          </label>
        </div>
      </div>

      {/* Storage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Assets</p>
              <p className="text-2xl font-bold text-white mt-1">105</p>
            </div>
            <div className="p-2 bg-orange-500/10 rounded-lg">
              <Folder className="h-5 w-5 text-orange-500" />
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Storage Used</p>
              <p className="text-2xl font-bold text-white mt-1">2.8 GB</p>
            </div>
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <File className="h-5 w-5 text-blue-500" />
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Downloads (30d)</p>
              <p className="text-2xl font-bold text-white mt-1">342</p>
            </div>
            <div className="p-2 bg-green-500/10 rounded-lg">
              <Download className="h-5 w-5 text-green-500" />
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Team Members</p>
              <p className="text-2xl font-bold text-white mt-1">8</p>
            </div>
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Eye className="h-5 w-5 text-purple-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Categories & Search */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              selectedCategory === 'all'
                ? 'bg-orange-500 text-white'
                : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
            }`}
          >
            All Assets
          </button>
          {assetCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                selectedCategory === cat.id
                  ? 'bg-gray-800 text-white'
                  : 'bg-gray-800/30 text-gray-400 hover:bg-gray-800/50'
              }`}
            >
              <span className="text-orange-500">{cat.icon}</span>
              <span>{cat.name}</span>
              <span className="text-xs bg-gray-700/50 px-1.5 py-0.5 rounded">
                {cat.count}
              </span>
            </button>
          ))}
        </div>
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="search"
            placeholder="Search assets by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-transparent"
          />
        </div>
      </div>

      {/* Assets Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredAssets.map((asset) => (
            <Card key={asset.id} className="p-4 hover:bg-gray-800/50 transition-colors group">
              <div className="relative">
                {/* Preview Image */}
                <div className="aspect-square bg-gray-800/50 rounded-lg mb-3 flex items-center justify-center">
                  {asset.type === 'image' ? (
                    <Image className="h-12 w-12 text-gray-600" />
                  ) : asset.type === 'pdf' ? (
                    <File className="h-12 w-12 text-red-500/50" />
                  ) : asset.type === 'video' ? (
                    <Video className="h-12 w-12 text-blue-500/50" />
                  ) : (
                    <Copy className="h-12 w-12 text-green-500/50" />
                  )}
                </div>
                
                {/* Asset Info */}
                <div className="mb-3">
                  <h3 className="font-medium text-white truncate">{asset.name}</h3>
                  <div className="flex items-center justify-between text-sm text-gray-400 mt-1">
                    <span>{asset.size}</span>
                    <span>{asset.uploaded}</span>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleDownload(asset.id)}
                    className="flex-1 py-1.5 bg-gray-700/50 hover:bg-gray-700 rounded text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    <Download className="h-3 w-3 inline mr-1" /> Download
                  </button>
                  <button
                    onClick={() => handleDelete(asset.id)}
                    className="p-1.5 bg-red-500/10 hover:bg-red-500/20 rounded text-red-400 hover:text-red-300 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* List View */
        <Card className="overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-800/30">
              <tr>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Name</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Type</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Size</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Category</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Uploaded</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {filteredAssets.map((asset) => (
                <tr key={asset.id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-gray-800/50 rounded mr-3">
                        {asset.type === 'image' ? (
                          <Image className="h-4 w-4 text-gray-400" />
                        ) : asset.type === 'pdf' ? (
                          <File className="h-4 w-4 text-red-400" />
                        ) : asset.type === 'video' ? (
                          <Video className="h-4 w-4 text-blue-400" />
                        ) : (
                          <Copy className="h-4 w-4 text-green-400" />
                        )}
                      </div>
                      <span className="text-white font-medium">{asset.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-gray-300 capitalize">{asset.type}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-gray-400">{asset.size}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="capitalize text-gray-300">
                      {assetCategories.find(c => c.id === asset.category)?.name}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-gray-400">{asset.uploaded}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDownload(asset.id)}
                        className="p-1.5 hover:bg-gray-700/50 rounded text-gray-400 hover:text-white transition-colors"
                        title="Download"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(asset.id)}
                        className="p-1.5 hover:bg-red-500/20 rounded text-gray-400 hover:text-red-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Upload Instructions */}
      <Card className="p-6 bg-gray-800/30 border-dashed border-2 border-gray-700/50">
        <div className="text-center">
          <Upload className="h-12 w-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">Drag & Drop Files Here</h3>
          <p className="text-gray-400 mb-4">
            Upload logos, brochures, posters, videos, and other marketing assets
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
            <span>Supports: PNG, JPG, PDF, MP4, DOC</span>
            <span>•</span>
            <span>Max size: 100MB per file</span>
          </div>
        </div>
      </Card>
    </div>
  );
}