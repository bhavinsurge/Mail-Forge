import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface SmartBlock {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  thumbnail: string;
  components: any[];
  syncEnabled: boolean;
  usageCount: number;
  lastUpdated: Date;
}

interface SmartBlocksProps {
  onSelectBlock: (block: SmartBlock) => void;
  onClose: () => void;
}

const SMART_BLOCK_CATEGORIES = [
  'All', 'Headers', 'Footers', 'Product Cards', 'CTAs', 'Social', 'Navigation', 'Content Blocks'
];

const SAMPLE_SMART_BLOCKS: SmartBlock[] = [
  {
    id: 'header-main',
    name: 'Main Header',
    description: 'Company header with logo and navigation',
    category: 'Headers',
    tags: ['header', 'logo', 'navigation', 'sync'],
    thumbnail: 'https://via.placeholder.com/300x150/3b82f6/ffffff?text=Header',
    components: [],
    syncEnabled: true,
    usageCount: 15,
    lastUpdated: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  },
  {
    id: 'footer-standard',
    name: 'Standard Footer',
    description: 'Footer with contact info and social links',
    category: 'Footers',
    tags: ['footer', 'contact', 'social', 'sync'],
    thumbnail: 'https://via.placeholder.com/300x150/64748b/ffffff?text=Footer',
    components: [],
    syncEnabled: true,
    usageCount: 12,
    lastUpdated: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  },
  {
    id: 'product-card',
    name: 'Product Showcase',
    description: 'Product card with image, title, price, and CTA',
    category: 'Product Cards',
    tags: ['product', 'ecommerce', 'cta'],
    thumbnail: 'https://via.placeholder.com/300x150/10b981/ffffff?text=Product',
    components: [],
    syncEnabled: false,
    usageCount: 8,
    lastUpdated: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
  },
  {
    id: 'cta-primary',
    name: 'Primary CTA Section',
    description: 'Main call-to-action with button and supporting text',
    category: 'CTAs',
    tags: ['cta', 'button', 'conversion'],
    thumbnail: 'https://via.placeholder.com/300x150/f59e0b/ffffff?text=CTA',
    components: [],
    syncEnabled: true,
    usageCount: 20,
    lastUpdated: new Date(Date.now() - 6 * 60 * 60 * 1000)
  },
  {
    id: 'social-follow',
    name: 'Social Follow',
    description: 'Social media follow section with platform icons',
    category: 'Social',
    tags: ['social', 'follow', 'icons'],
    thumbnail: 'https://via.placeholder.com/300x150/8b5cf6/ffffff?text=Social',
    components: [],
    syncEnabled: false,
    usageCount: 6,
    lastUpdated: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
  },
  {
    id: 'content-article',
    name: 'Article Preview',
    description: 'Article preview with image, title, excerpt, and read more',
    category: 'Content Blocks',
    tags: ['article', 'content', 'preview'],
    thumbnail: 'https://via.placeholder.com/300x150/dc2626/ffffff?text=Article',
    components: [],
    syncEnabled: false,
    usageCount: 4,
    lastUpdated: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  }
];

export function SmartBlocks({ onSelectBlock, onClose }: SmartBlocksProps) {
  const [smartBlocks, setSmartBlocks] = useState<SmartBlock[]>(SAMPLE_SMART_BLOCKS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showSyncOnly, setShowSyncOnly] = useState(false);
  
  // New block creation
  const [newBlockName, setNewBlockName] = useState('');
  const [newBlockDescription, setNewBlockDescription] = useState('');
  const [newBlockCategory, setNewBlockCategory] = useState('Content Blocks');
  const [newBlockTags, setNewBlockTags] = useState('');

  const filteredBlocks = smartBlocks.filter(block => {
    const matchesSearch = searchTerm === '' || 
                         block.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         block.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         block.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || block.category === selectedCategory;
    const matchesSync = !showSyncOnly || block.syncEnabled;
    
    return matchesSearch && matchesCategory && matchesSync;
  });

  const handleCreateBlock = () => {
    if (!newBlockName.trim() || !newBlockDescription.trim()) return;

    const newBlock: SmartBlock = {
      id: `block-${Date.now()}`,
      name: newBlockName,
      description: newBlockDescription,
      category: newBlockCategory,
      tags: newBlockTags.split(',').map(tag => tag.trim()).filter(Boolean),
      thumbnail: `https://via.placeholder.com/300x150/3b82f6/ffffff?text=${encodeURIComponent(newBlockName)}`,
      components: [],
      syncEnabled: false,
      usageCount: 0,
      lastUpdated: new Date()
    };

    setSmartBlocks(prev => [newBlock, ...prev]);
    
    // Reset form
    setNewBlockName('');
    setNewBlockDescription('');
    setNewBlockCategory('Content Blocks');
    setNewBlockTags('');
  };

  const handleToggleSync = (blockId: string) => {
    setSmartBlocks(prev => prev.map(block => 
      block.id === blockId 
        ? { ...block, syncEnabled: !block.syncEnabled }
        : block
    ));
  };

  const handleDeleteBlock = (blockId: string) => {
    setSmartBlocks(prev => prev.filter(block => block.id !== blockId));
  };

  const formatLastUpdated = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-6xl h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Smart Blocks</h2>
              <p className="text-slate-600">Reusable components that sync across all your templates</p>
            </div>
            <Button variant="ghost" onClick={onClose} data-testid="button-close-smart-blocks">
              <i className="fas fa-times"></i>
            </Button>
          </div>
          
          {/* Search and Filters */}
          <div className="mt-4 flex items-center space-x-4">
            <div className="flex-1">
              <Input
                placeholder="Search smart blocks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
                data-testid="input-search-blocks"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SMART_BLOCK_CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="sync-only"
                checked={showSyncOnly}
                onChange={(e) => setShowSyncOnly(e.target.checked)}
                className="rounded"
              />
              <label htmlFor="sync-only" className="text-sm text-slate-600">Sync enabled only</label>
            </div>
          </div>
        </div>

        <Tabs defaultValue="library" className="flex-1 flex flex-col">
          <TabsList className="mx-6 mt-4">
            <TabsTrigger value="library">Block Library</TabsTrigger>
            <TabsTrigger value="create">Create Block</TabsTrigger>
            <TabsTrigger value="sync">Sync Management</TabsTrigger>
          </TabsList>

          <TabsContent value="library" className="flex-1 overflow-hidden">
            <div className="h-full overflow-y-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBlocks.map((block) => (
                  <Card key={block.id} className="cursor-pointer hover:shadow-lg transition-shadow group">
                    <div className="relative">
                      <img
                        src={block.thumbnail}
                        alt={block.name}
                        className="w-full h-32 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-2 left-2 flex space-x-2">
                        {block.syncEnabled && (
                          <Badge className="bg-blue-500">
                            <i className="fas fa-sync mr-1"></i>
                            Sync
                          </Badge>
                        )}
                        <Badge variant="secondary">{block.category}</Badge>
                      </div>
                      <div className="absolute top-2 right-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="opacity-0 group-hover:opacity-100 transition-opacity bg-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteBlock(block.id);
                          }}
                        >
                          <i className="fas fa-trash text-red-500"></i>
                        </Button>
                      </div>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{block.name}</CardTitle>
                      <CardDescription className="text-sm">
                        {block.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {block.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {block.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{block.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                        <span>Used {block.usageCount} times</span>
                        <span>Updated {formatLastUpdated(block.lastUpdated)}</span>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button
                          className="flex-1"
                          onClick={() => onSelectBlock(block)}
                          data-testid={`button-use-block-${block.id}`}
                        >
                          <i className="fas fa-plus mr-1"></i>
                          Use Block
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleSync(block.id);
                          }}
                        >
                          <i className={`fas ${block.syncEnabled ? 'fa-sync' : 'fa-sync-disabled'}`}></i>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {filteredBlocks.length === 0 && (
                <div className="text-center py-12">
                  <i className="fas fa-cube text-4xl text-slate-300 mb-4"></i>
                  <p className="text-slate-500">No smart blocks found matching your criteria</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="create" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Create New Smart Block</CardTitle>
                  <CardDescription>
                    Create a reusable block from your current selection or build from scratch
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="block-name">Block Name</Label>
                      <Input
                        id="block-name"
                        placeholder="Header with Navigation"
                        value={newBlockName}
                        onChange={(e) => setNewBlockName(e.target.value)}
                        data-testid="input-block-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="block-category">Category</Label>
                      <Select value={newBlockCategory} onValueChange={setNewBlockCategory}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {SMART_BLOCK_CATEGORIES.slice(1).map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="block-description">Description</Label>
                    <Textarea
                      id="block-description"
                      placeholder="Describe what this block contains and when to use it..."
                      value={newBlockDescription}
                      onChange={(e) => setNewBlockDescription(e.target.value)}
                      rows={3}
                      data-testid="textarea-block-description"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="block-tags">Tags (comma-separated)</Label>
                    <Input
                      id="block-tags"
                      placeholder="header, navigation, logo, menu"
                      value={newBlockTags}
                      onChange={(e) => setNewBlockTags(e.target.value)}
                      data-testid="input-block-tags"
                    />
                  </div>
                  
                  <div className="bg-slate-50 rounded-lg p-4">
                    <h4 className="font-medium mb-2">Block Source</h4>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="source" value="selection" defaultChecked />
                        <span className="text-sm">Create from current selection (0 components selected)</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="source" value="scratch" />
                        <span className="text-sm">Create empty block and build from scratch</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="source" value="template" />
                        <span className="text-sm">Import from existing template</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button 
                      onClick={handleCreateBlock} 
                      disabled={!newBlockName.trim() || !newBlockDescription.trim()}
                      data-testid="button-create-block"
                    >
                      <i className="fas fa-plus mr-1"></i>
                      Create Smart Block
                    </Button>
                    <Button variant="outline">
                      <i className="fas fa-upload mr-1"></i>
                      Import Block
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sync" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Sync Management</CardTitle>
                  <CardDescription>
                    Manage which blocks are synchronized across all templates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {smartBlocks.filter(block => block.syncEnabled).map((block) => (
                      <div key={block.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <img 
                            src={block.thumbnail} 
                            alt={block.name}
                            className="w-16 h-10 object-cover rounded"
                          />
                          <div>
                            <h4 className="font-medium">{block.name}</h4>
                            <p className="text-sm text-slate-600">Used in {block.usageCount} templates</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-blue-500">
                            <i className="fas fa-sync mr-1"></i>
                            Synced
                          </Badge>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleToggleSync(block.id)}
                          >
                            Disable Sync
                          </Button>
                        </div>
                      </div>
                    ))}
                    
                    {smartBlocks.filter(block => block.syncEnabled).length === 0 && (
                      <div className="text-center py-8">
                        <i className="fas fa-sync text-4xl text-slate-300 mb-4"></i>
                        <p className="text-slate-500">No synchronized blocks yet</p>
                        <p className="text-sm text-slate-400">Enable sync on blocks to keep them updated across all templates</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Sync Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full" variant="outline">
                    <i className="fas fa-sync mr-2"></i>
                    Push Updates to All Templates
                  </Button>
                  <Button className="w-full" variant="outline">
                    <i className="fas fa-download mr-2"></i>
                    Pull Latest Changes
                  </Button>
                  <Button className="w-full" variant="outline">
                    <i className="fas fa-history mr-2"></i>
                    View Sync History
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}