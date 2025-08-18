import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  thumbnail: string;
  isPremium: boolean;
  components: any[];
}

interface TemplateLibraryProps {
  onSelectTemplate: (template: Template) => void;
  onClose: () => void;
}

const TEMPLATE_CATEGORIES = [
  'All', 'Newsletter', 'Promotional', 'Welcome', 'Transactional', 'Event', 'Holiday', 'E-commerce', 'Real Estate', 'Education'
];

const SAMPLE_TEMPLATES: Template[] = [
  {
    id: 'newsletter-modern',
    name: 'Modern Newsletter',
    description: 'Clean and modern newsletter template perfect for technology companies',
    category: 'Newsletter',
    tags: ['modern', 'clean', 'tech'],
    thumbnail: 'https://via.placeholder.com/300x400/3b82f6/ffffff?text=Newsletter',
    isPremium: false,
    components: []
  },
  {
    id: 'promo-sale',
    name: 'Flash Sale Promotion',
    description: 'Eye-catching promotional template with countdown timer',
    category: 'Promotional',
    tags: ['sale', 'urgent', 'countdown'],
    thumbnail: 'https://via.placeholder.com/300x400/ef4444/ffffff?text=Flash+Sale',
    isPremium: true,
    components: []
  },
  {
    id: 'welcome-onboarding',
    name: 'Welcome Onboarding',
    description: 'Friendly welcome email for new subscribers',
    category: 'Welcome',
    tags: ['welcome', 'onboarding', 'friendly'],
    thumbnail: 'https://via.placeholder.com/300x400/10b981/ffffff?text=Welcome',
    isPremium: false,
    components: []
  },
  {
    id: 'ecommerce-cart',
    name: 'Abandoned Cart Recovery',
    description: 'Professional abandoned cart recovery email',
    category: 'E-commerce',
    tags: ['ecommerce', 'cart', 'recovery'],
    thumbnail: 'https://via.placeholder.com/300x400/f59e0b/ffffff?text=Cart',
    isPremium: true,
    components: []
  },
  {
    id: 'event-invitation',
    name: 'Event Invitation',
    description: 'Elegant event invitation template',
    category: 'Event',
    tags: ['event', 'invitation', 'elegant'],
    thumbnail: 'https://via.placeholder.com/300x400/8b5cf6/ffffff?text=Event',
    isPremium: false,
    components: []
  },
  {
    id: 'holiday-christmas',
    name: 'Christmas Special',
    description: 'Festive Christmas themed email template',
    category: 'Holiday',
    tags: ['christmas', 'holiday', 'festive'],
    thumbnail: 'https://via.placeholder.com/300x400/dc2626/ffffff?text=Christmas',
    isPremium: true,
    components: []
  }
];

export function TemplateLibrary({ onSelectTemplate, onClose }: TemplateLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showPremiumOnly, setShowPremiumOnly] = useState(false);

  const filteredTemplates = SAMPLE_TEMPLATES.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    const matchesPremium = !showPremiumOnly || template.isPremium;
    
    return matchesSearch && matchesCategory && matchesPremium;
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-6xl h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Template Library</h2>
              <p className="text-slate-600">Choose from 1600+ professional email templates</p>
            </div>
            <Button variant="ghost" onClick={onClose} data-testid="button-close-library">
              <i className="fas fa-times"></i>
            </Button>
          </div>
          
          {/* Search and Filters */}
          <div className="mt-4 flex items-center space-x-4">
            <div className="flex-1">
              <Input
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
                data-testid="input-search-templates"
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="premium-only"
                checked={showPremiumOnly}
                onChange={(e) => setShowPremiumOnly(e.target.checked)}
                className="rounded"
              />
              <label htmlFor="premium-only" className="text-sm text-slate-600">Premium only</label>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="flex-1 flex flex-col">
          <TabsList className="mx-6 mt-4 grid grid-cols-5 lg:grid-cols-10">
            {TEMPLATE_CATEGORIES.map((category) => (
              <TabsTrigger key={category} value={category} className="text-xs">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={selectedCategory} className="flex-1 overflow-hidden">
            <div className="h-full overflow-y-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredTemplates.map((template) => (
                  <Card key={template.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img
                        src={template.thumbnail}
                        alt={template.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      {template.isPremium && (
                        <Badge className="absolute top-2 right-2 bg-amber-500">
                          <i className="fas fa-crown mr-1"></i>
                          Premium
                        </Badge>
                      )}
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <CardDescription className="text-sm">
                        {template.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {template.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <Button
                        className="w-full"
                        onClick={() => onSelectTemplate(template)}
                        data-testid={`button-select-template-${template.id}`}
                      >
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {filteredTemplates.length === 0 && (
                <div className="text-center py-12">
                  <i className="fas fa-search text-4xl text-slate-300 mb-4"></i>
                  <p className="text-slate-500">No templates found matching your criteria</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}