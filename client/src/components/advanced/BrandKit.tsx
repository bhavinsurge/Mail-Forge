import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

interface BrandColor {
  id: string;
  name: string;
  hex: string;
  usage: string;
}

interface BrandFont {
  id: string;
  name: string;
  family: string;
  weights: string[];
  fallback: string;
  file?: File;
}

interface BrandAsset {
  id: string;
  name: string;
  type: 'logo' | 'icon' | 'pattern' | 'image';
  url: string;
  usage: string;
}

interface BrandKitProps {
  onClose: () => void;
}

const SAMPLE_BRAND_COLORS: BrandColor[] = [
  { id: '1', name: 'Primary Blue', hex: '#3b82f6', usage: 'Buttons, links, headers' },
  { id: '2', name: 'Secondary Gray', hex: '#64748b', usage: 'Secondary text, borders' },
  { id: '3', name: 'Success Green', hex: '#10b981', usage: 'Success messages, CTAs' },
  { id: '4', name: 'Warning Orange', hex: '#f59e0b', usage: 'Alerts, notifications' },
  { id: '5', name: 'Background White', hex: '#ffffff', usage: 'Background, cards' },
  { id: '6', name: 'Text Black', hex: '#1f2937', usage: 'Primary text, headings' },
];

const SAMPLE_BRAND_FONTS: BrandFont[] = [
  { id: '1', name: 'Primary Font', family: 'Inter', weights: ['400', '500', '600', '700'], fallback: 'Arial, sans-serif' },
  { id: '2', name: 'Heading Font', family: 'Poppins', weights: ['600', '700', '800'], fallback: 'Arial, sans-serif' },
  { id: '3', name: 'Accent Font', family: 'Playfair Display', weights: ['400', '700'], fallback: 'Georgia, serif' },
];

const SAMPLE_BRAND_ASSETS: BrandAsset[] = [
  { id: '1', name: 'Company Logo', type: 'logo', url: 'https://via.placeholder.com/200x60/3b82f6/ffffff?text=LOGO', usage: 'Header, footer' },
  { id: '2', name: 'Icon Mark', type: 'icon', url: 'https://via.placeholder.com/60x60/3b82f6/ffffff?text=i', usage: 'Favicon, small spaces' },
  { id: '3', name: 'Background Pattern', type: 'pattern', url: 'https://via.placeholder.com/400x300/f8fafc/e2e8f0?text=Pattern', usage: 'Background decoration' },
];

export function BrandKit({ onClose }: BrandKitProps) {
  const [brandColors, setBrandColors] = useState<BrandColor[]>(SAMPLE_BRAND_COLORS);
  const [brandFonts, setBrandFonts] = useState<BrandFont[]>(SAMPLE_BRAND_FONTS);
  const [brandAssets, setBrandAssets] = useState<BrandAsset[]>(SAMPLE_BRAND_ASSETS);
  
  const [newColor, setNewColor] = useState({ name: '', hex: '#000000', usage: '' });
  const [newFont, setNewFont] = useState({ name: '', family: '', weights: ['400'], fallback: '' });

  const handleAddColor = () => {
    if (!newColor.name || !newColor.hex) return;
    
    const color: BrandColor = {
      id: Date.now().toString(),
      ...newColor,
    };
    
    setBrandColors(prev => [...prev, color]);
    setNewColor({ name: '', hex: '#000000', usage: '' });
  };

  const handleAddFont = () => {
    if (!newFont.name || !newFont.family) return;
    
    const font: BrandFont = {
      id: Date.now().toString(),
      ...newFont,
    };
    
    setBrandFonts(prev => [...prev, font]);
    setNewFont({ name: '', family: '', weights: ['400'], fallback: '' });
  };

  const handleRemoveColor = (id: string) => {
    setBrandColors(prev => prev.filter(color => color.id !== id));
  };

  const handleRemoveFont = (id: string) => {
    setBrandFonts(prev => prev.filter(font => font.id !== id));
  };

  const handleRemoveAsset = (id: string) => {
    setBrandAssets(prev => prev.filter(asset => asset.id !== id));
  };

  const handleFontUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.includes('font')) {
      // In a real implementation, you would upload the font file to your server
      alert(`Font file ${file.name} uploaded successfully!`);
    }
  };

  const exportBrandKit = () => {
    const brandKit = {
      colors: brandColors,
      fonts: brandFonts,
      assets: brandAssets,
      exportedAt: new Date().toISOString(),
    };
    
    const dataStr = JSON.stringify(brandKit, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'brand-kit.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-6xl h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Brand Kit Manager</h2>
              <p className="text-slate-600">Manage your brand colors, fonts, and assets</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={exportBrandKit}>
                <i className="fas fa-download mr-1"></i>
                Export
              </Button>
              <Button variant="ghost" onClick={onClose} data-testid="button-close-brand-kit">
                <i className="fas fa-times"></i>
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="colors" className="flex-1 flex flex-col">
          <TabsList className="mx-6 mt-4">
            <TabsTrigger value="colors">Colors</TabsTrigger>
            <TabsTrigger value="fonts">Fonts</TabsTrigger>
            <TabsTrigger value="assets">Assets</TabsTrigger>
            <TabsTrigger value="guidelines">Guidelines</TabsTrigger>
          </TabsList>

          <TabsContent value="colors" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto space-y-6">
              {/* Add New Color */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Add Brand Color</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="color-name">Color Name</Label>
                      <Input
                        id="color-name"
                        placeholder="Primary Blue"
                        value={newColor.name}
                        onChange={(e) => setNewColor(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="color-hex">Hex Code</Label>
                      <div className="flex space-x-2">
                        <Input
                          id="color-hex"
                          placeholder="#3b82f6"
                          value={newColor.hex}
                          onChange={(e) => setNewColor(prev => ({ ...prev, hex: e.target.value }))}
                        />
                        <input
                          type="color"
                          value={newColor.hex}
                          onChange={(e) => setNewColor(prev => ({ ...prev, hex: e.target.value }))}
                          className="w-12 h-10 border border-slate-300 rounded cursor-pointer"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="color-usage">Usage</Label>
                      <Input
                        id="color-usage"
                        placeholder="Buttons, links"
                        value={newColor.usage}
                        onChange={(e) => setNewColor(prev => ({ ...prev, usage: e.target.value }))}
                      />
                    </div>
                    <div className="flex items-end">
                      <Button onClick={handleAddColor} className="w-full">
                        Add Color
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Colors Grid */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Brand Colors</CardTitle>
                  <CardDescription>{brandColors.length} colors in your brand palette</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {brandColors.map((color) => (
                      <div key={color.id} className="border border-slate-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div 
                              className="w-12 h-12 rounded-lg border border-slate-200"
                              style={{ backgroundColor: color.hex }}
                            ></div>
                            <div>
                              <h4 className="font-medium">{color.name}</h4>
                              <p className="text-sm text-slate-600">{color.hex.toUpperCase()}</p>
                            </div>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleRemoveColor(color.id)}
                          >
                            <i className="fas fa-trash text-red-500"></i>
                          </Button>
                        </div>
                        <p className="text-sm text-slate-600">{color.usage}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="fonts" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto space-y-6">
              {/* Upload Custom Font */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Upload Custom Font</CardTitle>
                  <CardDescription>Upload .woff, .woff2, or .ttf font files</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
                    <input
                      type="file"
                      accept=".woff,.woff2,.ttf,.otf"
                      onChange={handleFontUpload}
                      className="hidden"
                      id="font-upload"
                    />
                    <label htmlFor="font-upload" className="cursor-pointer">
                      <i className="fas fa-cloud-upload-alt text-3xl text-slate-400 mb-2"></i>
                      <p className="text-slate-600">Click to upload font files</p>
                    </label>
                  </div>
                  
                  <Separator />
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="font-name">Font Name</Label>
                      <Input
                        id="font-name"
                        placeholder="Primary Font"
                        value={newFont.name}
                        onChange={(e) => setNewFont(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="font-family">Font Family</Label>
                      <Input
                        id="font-family"
                        placeholder="Inter"
                        value={newFont.family}
                        onChange={(e) => setNewFont(prev => ({ ...prev, family: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="font-fallback">Fallback</Label>
                      <Input
                        id="font-fallback"
                        placeholder="Arial, sans-serif"
                        value={newFont.fallback}
                        onChange={(e) => setNewFont(prev => ({ ...prev, fallback: e.target.value }))}
                      />
                    </div>
                  </div>
                  
                  <Button onClick={handleAddFont}>
                    Add Font
                  </Button>
                </CardContent>
              </Card>

              {/* Fonts List */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Brand Fonts</CardTitle>
                  <CardDescription>{brandFonts.length} fonts in your brand collection</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {brandFonts.map((font) => (
                      <div key={font.id} className="border border-slate-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-medium" style={{ fontFamily: font.family }}>{font.name}</h4>
                            <p className="text-sm text-slate-600">{font.family}</p>
                            <p className="text-xs text-slate-500">Fallback: {font.fallback}</p>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleRemoveFont(font.id)}
                          >
                            <i className="fas fa-trash text-red-500"></i>
                          </Button>
                        </div>
                        
                        <div className="mb-3">
                          <p className="text-sm font-medium mb-2">Available weights:</p>
                          <div className="flex flex-wrap gap-2">
                            {font.weights.map((weight) => (
                              <span 
                                key={weight} 
                                className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded"
                              >
                                {weight}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div 
                          className="text-lg"
                          style={{ fontFamily: font.family }}
                        >
                          The quick brown fox jumps over the lazy dog
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="assets" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto space-y-6">
              {/* Upload New Asset */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Upload Brand Asset</CardTitle>
                  <CardDescription>Upload logos, icons, and other brand assets</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
                    <i className="fas fa-images text-3xl text-slate-400 mb-2"></i>
                    <p className="text-slate-600">Drag and drop images here or click to browse</p>
                    <Button variant="outline" className="mt-2">
                      <i className="fas fa-upload mr-1"></i>
                      Upload Assets
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Assets Grid */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Brand Assets</CardTitle>
                  <CardDescription>{brandAssets.length} assets in your brand library</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {brandAssets.map((asset) => (
                      <div key={asset.id} className="border border-slate-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium">{asset.name}</h4>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleRemoveAsset(asset.id)}
                          >
                            <i className="fas fa-trash text-red-500"></i>
                          </Button>
                        </div>
                        
                        <div className="mb-3">
                          <img 
                            src={asset.url} 
                            alt={asset.name}
                            className="w-full h-20 object-contain border border-slate-200 rounded"
                          />
                        </div>
                        
                        <div className="space-y-1">
                          <p className="text-sm text-slate-600">Type: {asset.type}</p>
                          <p className="text-sm text-slate-600">Usage: {asset.usage}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="guidelines" className="flex-1 overflow-hidden">
            <div className="p-6 h-full overflow-y-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Brand Guidelines</CardTitle>
                  <CardDescription>Automatic brand guidelines generated from your brand kit</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-slate-50 rounded-lg p-6">
                    <h3 className="font-semibold mb-4">Color Usage Guidelines</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {brandColors.slice(0, 6).map((color) => (
                        <div key={color.id} className="text-center">
                          <div 
                            className="w-16 h-16 rounded-lg mx-auto mb-2 border border-slate-200"
                            style={{ backgroundColor: color.hex }}
                          ></div>
                          <p className="text-sm font-medium">{color.name}</p>
                          <p className="text-xs text-slate-600">{color.hex}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-slate-50 rounded-lg p-6">
                    <h3 className="font-semibold mb-4">Typography Scale</h3>
                    <div className="space-y-4">
                      {brandFonts.map((font, index) => (
                        <div key={font.id}>
                          <p className="text-sm text-slate-600 mb-1">{font.name}</p>
                          <div 
                            className="text-2xl font-semibold"
                            style={{ fontFamily: font.family }}
                          >
                            Heading Example
                          </div>
                          <div 
                            className="text-base"
                            style={{ fontFamily: font.family }}
                          >
                            Body text example with proper line height and spacing.
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}