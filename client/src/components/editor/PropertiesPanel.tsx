import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useEmailEditor } from '@/hooks/use-email-editor';
import { useMergeFields, useCreateMergeField } from '@/hooks/use-templates';
import { useToast } from '@/hooks/use-toast';

interface PropertiesPanelProps {
  emailEditor: ReturnType<typeof useEmailEditor>;
}

export function PropertiesPanel({ emailEditor }: PropertiesPanelProps) {
  const { currentTemplate, selectedComponent, updateTemplate, updateComponent, removeComponent, duplicateComponent } = emailEditor;
  const { data: mergeFields } = useMergeFields();
  const createMergeField = useCreateMergeField();
  const { toast } = useToast();

  const [newMergeField, setNewMergeField] = useState({
    name: '',
    displayName: '',
    type: 'text' as const,
    defaultValue: '',
  });

  const selectedComponentData = selectedComponent 
    ? findComponentById(currentTemplate.content, selectedComponent)
    : null;

  function findComponentById(components: any[], id: string): any {
    for (const component of components) {
      if (component.id === id) return component;
      if (component.children) {
        const found = findComponentById(component.children, id);
        if (found) return found;
      }
    }
    return null;
  }

  const handleCreateMergeField = async () => {
    if (!newMergeField.name || !newMergeField.displayName) {
      toast({
        title: "Validation Error",
        description: "Name and display name are required.",
        variant: "destructive",
      });
      return;
    }

    try {
      await createMergeField.mutateAsync(newMergeField);
      setNewMergeField({ name: '', displayName: '', type: 'text', defaultValue: '' });
      toast({
        title: "Merge field created",
        description: "Your merge field has been created successfully.",
      });
    } catch (error) {
      toast({
        title: "Creation failed",
        description: "Failed to create merge field. Please try again.",
        variant: "destructive",
      });
    }
  };

  const insertMergeTag = (fieldName: string) => {
    if (selectedComponentData && selectedComponentData.type === 'text') {
      const currentContent = selectedComponentData.props.content || '';
      const newContent = currentContent + `{{${fieldName}}}`;
      updateComponent(selectedComponent!, { props: { ...selectedComponentData.props, content: newContent } });
    }
  };

  return (
    <aside className="w-80 bg-white border-l border-slate-200 flex flex-col">
      <div className="p-4 border-b border-slate-200">
        <h2 className="font-semibold text-slate-800">Properties</h2>
        <p className="text-sm text-slate-500">
          {selectedComponent ? 'Configure selected component' : 'Configure email settings'}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* General Email Settings */}
        <div className="p-4">
          <h3 className="font-medium text-slate-700 mb-3">General</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="email-subject">Email Subject</Label>
              <Input
                id="email-subject"
                value={currentTemplate.subject}
                onChange={(e) => updateTemplate({ subject: e.target.value })}
                data-testid="input-email-subject"
              />
            </div>
            <div>
              <Label htmlFor="preheader-text">Preheader Text</Label>
              <Textarea
                id="preheader-text"
                value={currentTemplate.preheader}
                onChange={(e) => updateTemplate({ preheader: e.target.value })}
                rows={3}
                data-testid="textarea-preheader"
              />
            </div>
          </div>
        </div>

        {/* Component Settings */}
        {selectedComponentData && (
          <div className="p-4 border-t border-slate-100">
            <h3 className="font-medium text-slate-700 mb-3">Component Settings</h3>
            <div className="space-y-4">
              {selectedComponentData.type === 'text' && (
                <>
                  <div>
                    <Label htmlFor="text-content">Text Content</Label>
                    <Textarea
                      id="text-content"
                      value={selectedComponentData.props.content || ''}
                      onChange={(e) => updateComponent(selectedComponent!, { 
                        props: { ...selectedComponentData.props, content: e.target.value }
                      })}
                      rows={4}
                      data-testid="textarea-text-content"
                    />
                  </div>
                  <div>
                    <Label htmlFor="font-size">Font Size</Label>
                    <Select
                      value={selectedComponentData.props.fontSize || '16px'}
                      onValueChange={(value) => updateComponent(selectedComponent!, {
                        props: { ...selectedComponentData.props, fontSize: value }
                      })}
                    >
                      <SelectTrigger data-testid="select-font-size">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12px">12px</SelectItem>
                        <SelectItem value="14px">14px</SelectItem>
                        <SelectItem value="16px">16px</SelectItem>
                        <SelectItem value="18px">18px</SelectItem>
                        <SelectItem value="20px">20px</SelectItem>
                        <SelectItem value="24px">24px</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="text-color">Text Color</Label>
                    <Input
                      id="text-color"
                      type="color"
                      value={selectedComponentData.props.color || '#000000'}
                      onChange={(e) => updateComponent(selectedComponent!, {
                        props: { ...selectedComponentData.props, color: e.target.value }
                      })}
                      data-testid="input-text-color"
                    />
                  </div>
                </>
              )}

              {selectedComponentData.type === 'button' && (
                <>
                  <div>
                    <Label htmlFor="button-text">Button Text</Label>
                    <Input
                      id="button-text"
                      value={selectedComponentData.props.text || ''}
                      onChange={(e) => updateComponent(selectedComponent!, {
                        props: { ...selectedComponentData.props, text: e.target.value }
                      })}
                      data-testid="input-button-text"
                    />
                  </div>
                  <div>
                    <Label htmlFor="button-url">Button URL</Label>
                    <Input
                      id="button-url"
                      type="url"
                      value={selectedComponentData.props.url || ''}
                      onChange={(e) => updateComponent(selectedComponent!, {
                        props: { ...selectedComponentData.props, url: e.target.value }
                      })}
                      data-testid="input-button-url"
                    />
                  </div>
                  <div>
                    <Label htmlFor="button-bg-color">Background Color</Label>
                    <Input
                      id="button-bg-color"
                      type="color"
                      value={selectedComponentData.props.backgroundColor || '#2563EB'}
                      onChange={(e) => updateComponent(selectedComponent!, {
                        props: { ...selectedComponentData.props, backgroundColor: e.target.value }
                      })}
                      data-testid="input-button-bg-color"
                    />
                  </div>
                </>
              )}

              {selectedComponentData.type === 'image' && (
                <>
                  <div>
                    <Label htmlFor="image-src">Image URL</Label>
                    <Input
                      id="image-src"
                      type="url"
                      value={selectedComponentData.props.src || ''}
                      onChange={(e) => updateComponent(selectedComponent!, {
                        props: { ...selectedComponentData.props, src: e.target.value }
                      })}
                      data-testid="input-image-src"
                    />
                  </div>
                  <div>
                    <Label htmlFor="image-alt">Alt Text</Label>
                    <Input
                      id="image-alt"
                      value={selectedComponentData.props.alt || ''}
                      onChange={(e) => updateComponent(selectedComponent!, {
                        props: { ...selectedComponentData.props, alt: e.target.value }
                      })}
                      data-testid="input-image-alt"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Merge Tags */}
        <div className="p-4 border-t border-slate-100">
          <h3 className="font-medium text-slate-700 mb-3">Merge Tags</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {mergeFields?.map((field: any) => (
                <Button
                  key={field.id}
                  variant="outline"
                  size="sm"
                  className="text-xs bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
                  onClick={() => insertMergeTag(field.name)}
                  data-testid={`button-merge-tag-${field.name}`}
                >
                  {`{{${field.name}}}`}
                </Button>
              )) || [
                <Button key="firstName" variant="outline" size="sm" className="text-xs bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" onClick={() => insertMergeTag('firstName')}>
                  {`{{firstName}}`}
                </Button>,
                <Button key="lastName" variant="outline" size="sm" className="text-xs bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" onClick={() => insertMergeTag('lastName')}>
                  {`{{lastName}}`}
                </Button>,
                <Button key="email" variant="outline" size="sm" className="text-xs bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" onClick={() => insertMergeTag('email')}>
                  {`{{email}}`}
                </Button>,
                <Button key="company" variant="outline" size="sm" className="text-xs bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" onClick={() => insertMergeTag('company')}>
                  {`{{company}}`}
                </Button>
              ]}
            </div>

            {/* Add Custom Merge Field */}
            <div className="space-y-2">
              <Input
                placeholder="Field name (e.g., firstName)"
                value={newMergeField.name}
                onChange={(e) => setNewMergeField(prev => ({ ...prev, name: e.target.value }))}
                data-testid="input-merge-field-name"
              />
              <Input
                placeholder="Display name (e.g., First Name)"
                value={newMergeField.displayName}
                onChange={(e) => setNewMergeField(prev => ({ ...prev, displayName: e.target.value }))}
                data-testid="input-merge-field-display"
              />
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={handleCreateMergeField}
                disabled={createMergeField.isPending}
                data-testid="button-add-merge-field"
              >
                <i className="fas fa-plus mr-1"></i>
                Add Custom Tag
              </Button>
            </div>
          </div>
        </div>

        {/* AMP Settings */}
        <div className="p-4 border-t border-slate-100">
          <h3 className="font-medium text-slate-700 mb-3 flex items-center">
            <i className="fas fa-bolt mr-2 text-amber-500"></i>
            AMP Settings
          </h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="amp-enabled"
                checked={currentTemplate.isAMP}
                onCheckedChange={(checked) => updateTemplate({ isAMP: !!checked })}
                data-testid="checkbox-amp-enabled"
              />
              <Label htmlFor="amp-enabled" className="text-sm">Enable AMP Email</Label>
            </div>
            <div className="text-xs text-slate-500 bg-amber-50 border border-amber-200 rounded p-2">
              <i className="fas fa-info-circle mr-1"></i>
              AMP emails provide interactive experiences but require validation
            </div>
          </div>
        </div>

        {/* Component Actions */}
        {selectedComponent && (
          <div className="p-4 border-t border-slate-200 bg-slate-50">
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => duplicateComponent(selectedComponent)}
                data-testid="button-duplicate-component"
              >
                <i className="fas fa-copy mr-2"></i>
                Duplicate Component
              </Button>
              <Button
                variant="destructive"
                size="sm"
                className="w-full"
                onClick={() => removeComponent(selectedComponent)}
                data-testid="button-delete-component"
              >
                <i className="fas fa-trash mr-2"></i>
                Delete Component
              </Button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
