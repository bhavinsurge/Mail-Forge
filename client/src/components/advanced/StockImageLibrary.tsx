import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

interface StockImage {
  id: string;
  url: string;
  smallUrl: string;
  photographer: string;
  source: 'pexels' | 'pixabay' | 'unsplash';
  tags: string[];
  alt: string;
}

interface StockImageLibraryProps {
  onSelectImage: (image: StockImage) => void;
  onClose: () => void;
}

const SAMPLE_IMAGES: StockImage[] = [
  {
    id: '1',
    url: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
    smallUrl: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=300',
    photographer: 'Fauxels',
    source: 'pexels',
    tags: ['business', 'office', 'team'],
    alt: 'Business team meeting'
  },
  {
    id: '2',
    url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    smallUrl: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300',
    photographer: 'Fauxels',
    source: 'pexels',
    tags: ['business', 'meeting', 'discussion'],
    alt: 'Business discussion'
  },
  {
    id: '3',
    url: 'https://images.pexels.com/photos/1181673/pexels-photo-1181673.jpeg?auto=compress&cs=tinysrgb&w=800',
    smallUrl: 'https://images.pexels.com/photos/1181673/pexels-photo-1181673.jpeg?auto=compress&cs=tinysrgb&w=300',
    photographer: 'Christina Morillo',
    source: 'pexels',
    tags: ['technology', 'laptop', 'work'],
    alt: 'Person working on laptop'
  },
  {
    id: '4',
    url: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=800',
    smallUrl: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=300',
    photographer: 'rawpixel.com',
    source: 'pexels',
    tags: ['shopping', 'ecommerce', 'bags'],
    alt: 'Shopping bags'
  },
  {
    id: '5',
    url: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800',
    smallUrl: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=300',
    photographer: 'Chan Walrus',
    source: 'pexels',
    tags: ['food', 'restaurant', 'dining'],
    alt: 'Restaurant food'
  },
  {
    id: '6',
    url: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    smallUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=300',
    photographer: 'Ella Olsson',
    source: 'pexels',
    tags: ['travel', 'vacation', 'beach'],
    alt: 'Beach vacation'
  }
];

const IMAGE_CATEGORIES = [
  { id: 'all', name: 'All Images', icon: 'fas fa-images' },
  { id: 'business', name: 'Business', icon: 'fas fa-briefcase' },
  { id: 'technology', name: 'Technology', icon: 'fas fa-laptop' },
  { id: 'lifestyle', name: 'Lifestyle', icon: 'fas fa-user' },
  { id: 'food', name: 'Food & Dining', icon: 'fas fa-utensils' },
  { id: 'travel', name: 'Travel', icon: 'fas fa-plane' },
  { id: 'nature', name: 'Nature', icon: 'fas fa-leaf' },
  { id: 'abstract', name: 'Abstract', icon: 'fas fa-palette' }
];

export function StockImageLibrary({ onSelectImage, onClose }: StockImageLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [images, setImages] = useState<StockImage[]>(SAMPLE_IMAGES);
  const [loading, setLoading] = useState(false);

  const filteredImages = images.filter(image => {
    const matchesSearch = searchTerm === '' || 
                         image.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         image.alt.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || 
                           image.tags.some(tag => tag.toLowerCase().includes(selectedCategory.toLowerCase()));
    
    return matchesSearch && matchesCategory;
  });

  const handleSearch = async () => {
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    try {
      // In a real implementation, you would call APIs like:
      // - Pexels API: https://api.pexels.com/v1/search
      // - Pixabay API: https://pixabay.com/api/
      // - Unsplash API: https://api.unsplash.com/search/photos
      
      // For demo, we'll simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Add some mock results based on search term
      const mockResults: StockImage[] = [
        {
          id: `search-${Date.now()}`,
          url: `https://via.placeholder.com/800x600/3b82f6/ffffff?text=${encodeURIComponent(searchTerm)}`,
          smallUrl: `https://via.placeholder.com/300x200/3b82f6/ffffff?text=${encodeURIComponent(searchTerm)}`,
          photographer: 'Stock Photographer',
          source: 'pexels',
          tags: [searchTerm.toLowerCase()],
          alt: `${searchTerm} image`
        }
      ];
      
      setImages(prev => [...mockResults, ...prev]);
    } catch (error) {
      console.error('Error fetching images:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-6xl h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Stock Images</h2>
              <p className="text-slate-600">Choose from millions of high-quality stock photos</p>
            </div>
            <Button variant="ghost" onClick={onClose} data-testid="button-close-stock-images">
              <i className="fas fa-times"></i>
            </Button>
          </div>
          
          {/* Search */}
          <div className="mt-4 flex items-center space-x-2">
            <div className="flex-1">
              <Input
                placeholder="Search for images..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full"
                data-testid="input-search-images"
              />
            </div>
            <Button onClick={handleSearch} disabled={loading} data-testid="button-search-images">
              {loading ? (
                <i className="fas fa-spinner fa-spin"></i>
              ) : (
                <i className="fas fa-search"></i>
              )}
            </Button>
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="flex-1 flex flex-col">
          <TabsList className="mx-6 mt-4 grid grid-cols-4 lg:grid-cols-8">
            {IMAGE_CATEGORIES.map((category) => (
              <TabsTrigger key={category.id} value={category.id} className="text-xs">
                <i className={`${category.icon} mr-1`}></i>
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={selectedCategory} className="flex-1 overflow-hidden">
            <div className="h-full overflow-y-auto p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {filteredImages.map((image) => (
                  <Card key={image.id} className="cursor-pointer hover:shadow-lg transition-shadow group">
                    <CardContent className="p-0">
                      <div className="relative">
                        <img
                          src={image.smallUrl}
                          alt={image.alt}
                          className="w-full h-32 object-cover rounded-t-lg"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 rounded-t-lg flex items-center justify-center">
                          <Button
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => onSelectImage(image)}
                            data-testid={`button-select-image-${image.id}`}
                          >
                            <i className="fas fa-check mr-1"></i>
                            Select
                          </Button>
                        </div>
                        <Badge className="absolute top-2 right-2 text-xs" variant="secondary">
                          {image.source}
                        </Badge>
                      </div>
                      <div className="p-2">
                        <p className="text-xs text-slate-600 truncate">by {image.photographer}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {image.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {filteredImages.length === 0 && !loading && (
                <div className="text-center py-12">
                  <i className="fas fa-image text-4xl text-slate-300 mb-4"></i>
                  <p className="text-slate-500">No images found. Try searching for different keywords.</p>
                </div>
              )}
              
              {loading && (
                <div className="text-center py-12">
                  <i className="fas fa-spinner fa-spin text-4xl text-slate-300 mb-4"></i>
                  <p className="text-slate-500">Searching for images...</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}