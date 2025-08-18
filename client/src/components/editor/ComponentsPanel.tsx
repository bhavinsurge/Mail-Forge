import { useState } from 'react';
import { useDrag } from 'react-dnd';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useEmailEditor } from '@/hooks/use-email-editor';
import { useTemplates } from '@/hooks/use-templates';
import { ComponentType } from '@/types/email';

const COMPONENT_TYPES: ComponentType[] = [
  { id: 'text', name: 'Text', icon: 'fas fa-font', category: 'basic', defaultProps: { content: 'Your text here', fontSize: '16px', color: '#000000', textAlign: 'left', fontWeight: 'normal', margin: '10px 0' } },
  { id: 'image', name: 'Image', icon: 'fas fa-image', category: 'basic', defaultProps: { src: '', alt: '', width: '100%', height: 'auto', margin: '10px 0' } },
  { id: 'button', name: 'Button', icon: 'fas fa-mouse-pointer', category: 'basic', defaultProps: { text: 'Click here', url: '#', backgroundColor: '#2563EB', color: '#ffffff', borderRadius: '6px', padding: '12px 24px', margin: '10px 0' } },
  { id: 'spacer', name: 'Spacer', icon: 'fas fa-arrows-alt-v', category: 'basic', defaultProps: { height: '20px', backgroundColor: 'transparent', margin: '0' } },
  { id: 'divider', name: 'Divider', icon: 'fas fa-minus', category: 'basic', defaultProps: { color: '#e2e8f0', thickness: '1px', width: '100%', margin: '20px 0' } },
  { id: 'columns', name: 'Columns', icon: 'fas fa-th', category: 'basic', defaultProps: { columns: 2, gap: '16px', margin: '10px 0' } },
  { id: 'menu', name: 'Menu', icon: 'fas fa-bars', category: 'interactive', defaultProps: { items: [{ text: 'Home', url: '#' }, { text: 'About', url: '#' }, { text: 'Contact', url: '#' }], layout: 'horizontal', backgroundColor: '#f8f9fa', textColor: '#333333', margin: '10px 0' } },
  { id: 'banner', name: 'Banner', icon: 'fas fa-flag', category: 'interactive', defaultProps: { text: 'Important announcement!', backgroundColor: '#3b82f6', color: '#ffffff', padding: '16px', textAlign: 'center', margin: '10px 0' } },
  { id: 'video', name: 'Video', icon: 'fas fa-play', category: 'interactive', defaultProps: { url: '', poster: '', width: '100%', height: '315px', margin: '10px 0' } },
  { id: 'social', name: 'Social', icon: 'fab fa-facebook', category: 'social', defaultProps: { platforms: ['facebook', 'twitter', 'instagram'], size: '40px', spacing: '10px', margin: '10px 0' } },
  { id: 'amp-accordion', name: 'Accordion', icon: 'fas fa-list', category: 'amp', defaultProps: { items: [{ title: 'Section 1', content: 'Content for section 1' }, { title: 'Section 2', content: 'Content for section 2' }], margin: '10px 0' } },
  { id: 'amp-form', name: 'Form', icon: 'fas fa-wpforms', category: 'amp', defaultProps: { fields: [{ type: 'email', label: 'Email', name: 'email', required: true }, { type: 'text', label: 'Name', name: 'name', required: true }], submitText: 'Subscribe', action: '/api/submit', margin: '10px 0' } },
  { id: 'timer', name: 'Timer', icon: 'fas fa-clock', category: 'amp', defaultProps: { endDate: '2024-12-31T23:59:59', title: 'Limited Time Offer!', backgroundColor: '#1f2937', textColor: '#ffffff', margin: '10px 0' } },
  { id: 'carousel', name: 'Carousel', icon: 'fas fa-images', category: 'amp', defaultProps: { images: [{ src: 'https://via.placeholder.com/400x200', alt: 'Slide 1', caption: 'First slide' }, { src: 'https://via.placeholder.com/400x200', alt: 'Slide 2', caption: 'Second slide' }], autoplay: false, margin: '10px 0' } },
  
  // Premium Components (Stripo-like)
  { id: 'countdown', name: 'Countdown', icon: 'fas fa-stopwatch', category: 'premium', defaultProps: { targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), layout: 'horizontal', showDays: true, showHours: true, showMinutes: true, showSeconds: true, backgroundColor: '#ffffff', textColor: '#333333', numberColor: '#3b82f6', borderRadius: 8, fontSize: 16, margin: '10px 0' } },
  { id: 'product-card', name: 'Product Card', icon: 'fas fa-shopping-cart', category: 'premium', defaultProps: { productName: 'Premium Product', productImage: 'https://via.placeholder.com/300x200/3b82f6/ffffff?text=Product', originalPrice: '99.99', salePrice: '79.99', currency: '$', ctaText: 'Shop Now', ctaUrl: '#', backgroundColor: '#ffffff', borderRadius: 12, showBadge: true, badgeText: 'SALE', showRating: true, rating: 4.5, margin: '10px 0' } },
  { id: 'testimonial', name: 'Testimonial', icon: 'fas fa-quote-left', category: 'premium', defaultProps: { testimonialText: 'This product has completely transformed our workflow. The results speak for themselves!', authorName: 'John Smith', authorTitle: 'CEO', authorCompany: 'Tech Solutions Inc.', authorImage: 'https://via.placeholder.com/60x60/3b82f6/ffffff?text=JS', backgroundColor: '#f8fafc', textColor: '#1f2937', layout: 'center', showRating: true, rating: 5, margin: '10px 0' } },
  { id: 'qr-code', name: 'QR Code', icon: 'fas fa-qrcode', category: 'premium', defaultProps: { url: 'https://example.com', size: 150, backgroundColor: '#ffffff', foregroundColor: '#000000', borderRadius: 8, showLabel: true, labelText: 'Scan to visit website', margin: '10px 0' } },
  { id: 'progress-bar', name: 'Progress Bar', icon: 'fas fa-chart-line', category: 'premium', defaultProps: { progress: 75, label: 'Campaign Progress', showPercentage: true, backgroundColor: '#e5e7eb', fillColor: '#3b82f6', height: 24, borderRadius: 12, textColor: '#1f2937', fontSize: 14, animated: false, striped: false, margin: '10px 0' } },
];

interface DraggableComponentProps {
  component: ComponentType;
  emailEditor: ReturnType<typeof useEmailEditor>;
}

function DraggableComponent({ component, emailEditor }: DraggableComponentProps) {
  const [{ isDragging }, drag] = useDrag({
    type: 'component',
    item: { type: component.id, defaultProps: component.defaultProps },
    // Remove the end handler to prevent duplicate component creation
    // The drop zones will handle component creation
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag}
      className={`p-3 border border-slate-200 rounded-lg cursor-pointer text-center hover:border-primary-500 transition-colors ${
        isDragging ? 'opacity-50' : ''
      }`}
      data-testid={`component-${component.id}`}
    >
      <i className={`${component.icon} text-slate-600 mb-1`}></i>
      <div className="text-xs text-slate-600">{component.name}</div>
    </div>
  );
}

interface ComponentsPanelProps {
  emailEditor: ReturnType<typeof useEmailEditor>;
}

export function ComponentsPanel({ emailEditor }: ComponentsPanelProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const { data: templates, isLoading } = useTemplates();

  const filteredComponents = COMPONENT_TYPES.filter(component =>
    component.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const componentsByCategory = filteredComponents.reduce((acc, component) => {
    if (!acc[component.category]) {
      acc[component.category] = [];
    }
    acc[component.category].push(component);
    return acc;
  }, {} as Record<string, ComponentType[]>);

  const categoryConfig = {
    basic: { name: 'Basic', icon: 'fas fa-cube', color: 'text-primary-500' },
    interactive: { name: 'Interactive', icon: 'fas fa-mouse-pointer', color: 'text-primary-500' },
    social: { name: 'Social', icon: 'fas fa-share-alt', color: 'text-primary-500' },
    amp: { name: 'AMP', icon: 'fas fa-bolt', color: 'text-amber-500' },
    premium: { name: 'Premium', icon: 'fas fa-crown', color: 'text-purple-500' },
  };

  return (
    <aside className="w-80 bg-white border-r border-slate-200 flex flex-col">
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">Components</h2>
          <button className="text-slate-400 hover:text-slate-600">
            <i className="fas fa-search"></i>
          </button>
        </div>
        <Input
          type="text"
          placeholder="Search components..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="mt-2"
          data-testid="input-search-components"
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        {Object.entries(componentsByCategory).map(([category, components]) => (
          <div key={category} className="p-4 border-t border-slate-100 first:border-t-0">
            <h3 className="font-medium text-slate-700 mb-3 flex items-center">
              <i className={`${categoryConfig[category as keyof typeof categoryConfig].icon} mr-2 ${categoryConfig[category as keyof typeof categoryConfig].color}`}></i>
              {categoryConfig[category as keyof typeof categoryConfig].name}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {components.map((component) => (
                <DraggableComponent
                  key={component.id}
                  component={component}
                  emailEditor={emailEditor}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Templates Section */}
        <div className="p-4 border-t border-slate-100">
          <h3 className="font-medium text-slate-700 mb-3 flex items-center">
            <i className="fas fa-layer-group mr-2 text-primary-500"></i>
            Templates
          </h3>
          <div className="space-y-2">
            {isLoading ? (
              <div className="text-sm text-slate-500">Loading templates...</div>
            ) : templates?.length > 0 ? (
              templates.slice(0, 3).map((template: any) => (
                <div
                  key={template.id}
                  className="p-2 border border-slate-200 rounded cursor-pointer hover:border-primary-500 transition-colors"
                  onClick={() => emailEditor.setCurrentTemplate(template)}
                  data-testid={`template-${template.id}`}
                >
                  <div className="text-sm font-medium">{template.name}</div>
                  <div className="text-xs text-slate-500">
                    {template.updatedAt ? new Date(template.updatedAt).toLocaleDateString() : 'Recently created'}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-sm text-slate-500">No templates yet</div>
            )}
          </div>
          <Button variant="outline" size="sm" className="w-full mt-3" data-testid="button-new-template">
            <i className="fas fa-plus mr-1"></i>
            New Template
          </Button>
        </div>
      </div>
    </aside>
  );
}
