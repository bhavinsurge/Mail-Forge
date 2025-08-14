import { useState } from 'react';
import { useDrag } from 'react-dnd';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useEmailEditor } from '@/hooks/use-email-editor';
import { useTemplates } from '@/hooks/use-templates';
import { ComponentType } from '@/types/email';

const COMPONENT_TYPES: ComponentType[] = [
  { id: 'text', name: 'Text', icon: 'fas fa-font', category: 'basic', defaultProps: { content: 'Your text here', fontSize: '16px', color: '#000000' } },
  { id: 'image', name: 'Image', icon: 'fas fa-image', category: 'basic', defaultProps: { src: '', alt: '', width: '100%' } },
  { id: 'button', name: 'Button', icon: 'fas fa-mouse-pointer', category: 'basic', defaultProps: { text: 'Click here', url: '#', backgroundColor: '#2563EB', color: '#ffffff' } },
  { id: 'spacer', name: 'Spacer', icon: 'fas fa-arrows-alt-v', category: 'basic', defaultProps: { height: '20px' } },
  { id: 'divider', name: 'Divider', icon: 'fas fa-minus', category: 'basic', defaultProps: { color: '#e2e8f0', thickness: '1px' } },
  { id: 'columns', name: 'Columns', icon: 'fas fa-th', category: 'basic', defaultProps: { columns: 2, gap: '16px' } },
  { id: 'menu', name: 'Menu', icon: 'fas fa-bars', category: 'interactive', defaultProps: { items: [] } },
  { id: 'html', name: 'HTML', icon: 'fas fa-code', category: 'interactive', defaultProps: { content: '<p>Custom HTML</p>' } },
  { id: 'banner', name: 'Banner', icon: 'fas fa-flag', category: 'interactive', defaultProps: { text: 'Banner text', backgroundColor: '#f1f5f9' } },
  { id: 'video', name: 'Video', icon: 'fas fa-play', category: 'interactive', defaultProps: { url: '', poster: '' } },
  { id: 'social', name: 'Social', icon: 'fab fa-facebook', category: 'social', defaultProps: { platforms: ['facebook', 'twitter', 'instagram'] } },
  { id: 'share', name: 'Share', icon: 'fas fa-share', category: 'social', defaultProps: { platforms: ['facebook', 'twitter', 'linkedin'] } },
  { id: 'amp-accordion', name: 'Accordion', icon: 'fas fa-list', category: 'amp', defaultProps: { items: [] } },
  { id: 'amp-form', name: 'Form', icon: 'fas fa-wpforms', category: 'amp', defaultProps: { fields: [] } },
  { id: 'timer', name: 'Timer', icon: 'fas fa-clock', category: 'amp', defaultProps: { endDate: '' } },
  { id: 'carousel', name: 'Carousel', icon: 'fas fa-images', category: 'amp', defaultProps: { images: [] } },
];

interface DraggableComponentProps {
  component: ComponentType;
  emailEditor: ReturnType<typeof useEmailEditor>;
}

function DraggableComponent({ component, emailEditor }: DraggableComponentProps) {
  const [{ isDragging }, drag] = useDrag({
    type: 'component',
    item: { type: component.id, defaultProps: component.defaultProps },
    end: (item, monitor) => {
      if (monitor.didDrop()) {
        const newComponent = {
          id: `${component.id}-${Date.now()}`,
          type: component.id,
          props: component.defaultProps,
        };
        emailEditor.addComponent(newComponent);
      }
    },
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
