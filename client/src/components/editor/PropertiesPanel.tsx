import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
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
              {/* Universal Margin Settings */}
              <div className="space-y-2">
                <Label>Margin Settings</Label>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-xs">Top/Bottom</Label>
                    <Input
                      placeholder="10px"
                      value={selectedComponentData.props.margin?.split(' ')[0] || '10px'}
                      onChange={(e) => {
                        const currentMargin = selectedComponentData.props.margin || '10px 0';
                        const parts = currentMargin.split(' ');
                        const newMargin = parts.length === 2 ? `${e.target.value} ${parts[1]}` : `${e.target.value} 0`;
                        updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, margin: newMargin }
                        });
                      }}
                      data-testid="input-margin-vertical"
                    />
                  </div>
                  <div>
                    <Label className="text-xs">Left/Right</Label>
                    <Input
                      placeholder="0"
                      value={selectedComponentData.props.margin?.split(' ')[1] || '0'}
                      onChange={(e) => {
                        const currentMargin = selectedComponentData.props.margin || '10px 0';
                        const parts = currentMargin.split(' ');
                        const newMargin = `${parts[0] || '10px'} ${e.target.value}`;
                        updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, margin: newMargin }
                        });
                      }}
                      data-testid="input-margin-horizontal"
                    />
                  </div>
                </div>
              </div>

              <Separator />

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
                  <div className="grid grid-cols-2 gap-2">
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
                          <SelectItem value="10px">10px</SelectItem>
                          <SelectItem value="12px">12px</SelectItem>
                          <SelectItem value="14px">14px</SelectItem>
                          <SelectItem value="16px">16px</SelectItem>
                          <SelectItem value="18px">18px</SelectItem>
                          <SelectItem value="20px">20px</SelectItem>
                          <SelectItem value="24px">24px</SelectItem>
                          <SelectItem value="28px">28px</SelectItem>
                          <SelectItem value="32px">32px</SelectItem>
                          <SelectItem value="36px">36px</SelectItem>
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
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="text-align">Text Align</Label>
                      <Select
                        value={selectedComponentData.props.textAlign || 'left'}
                        onValueChange={(value) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, textAlign: value }
                        })}
                      >
                        <SelectTrigger data-testid="select-text-align">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="left">Left</SelectItem>
                          <SelectItem value="center">Center</SelectItem>
                          <SelectItem value="right">Right</SelectItem>
                          <SelectItem value="justify">Justify</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="text-weight">Font Weight</Label>
                      <Select
                        value={selectedComponentData.props.fontWeight || 'normal'}
                        onValueChange={(value) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, fontWeight: value }
                        })}
                      >
                        <SelectTrigger data-testid="select-text-weight">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="normal">Normal</SelectItem>
                          <SelectItem value="bold">Bold</SelectItem>
                          <SelectItem value="lighter">Light</SelectItem>
                          <SelectItem value="500">Medium</SelectItem>
                          <SelectItem value="600">Semi Bold</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Quick Format</Label>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, fontWeight: selectedComponentData.props.fontWeight === 'bold' ? 'normal' : 'bold' }
                        })}
                        className={selectedComponentData.props.fontWeight === 'bold' ? 'bg-blue-100' : ''}
                        data-testid="button-text-bold"
                      >
                        <i className="fas fa-bold"></i>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, fontStyle: selectedComponentData.props.fontStyle === 'italic' ? 'normal' : 'italic' }
                        })}
                        className={selectedComponentData.props.fontStyle === 'italic' ? 'bg-blue-100' : ''}
                        data-testid="button-text-italic"
                      >
                        <i className="fas fa-italic"></i>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, textDecoration: selectedComponentData.props.textDecoration === 'underline' ? 'none' : 'underline' }
                        })}
                        className={selectedComponentData.props.textDecoration === 'underline' ? 'bg-blue-100' : ''}
                        data-testid="button-text-underline"
                      >
                        <i className="fas fa-underline"></i>
                      </Button>
                    </div>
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
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="button-bg-color">Background</Label>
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
                    <div>
                      <Label htmlFor="button-text-color">Text Color</Label>
                      <Input
                        id="button-text-color"
                        type="color"
                        value={selectedComponentData.props.color || '#ffffff'}
                        onChange={(e) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, color: e.target.value }
                        })}
                        data-testid="input-button-text-color"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="button-padding">Padding</Label>
                      <Input
                        id="button-padding"
                        value={selectedComponentData.props.padding || '12px 24px'}
                        onChange={(e) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, padding: e.target.value }
                        })}
                        data-testid="input-button-padding"
                      />
                    </div>
                    <div>
                      <Label htmlFor="button-radius">Border Radius</Label>
                      <Input
                        id="button-radius"
                        value={selectedComponentData.props.borderRadius || '6px'}
                        onChange={(e) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, borderRadius: e.target.value }
                        })}
                        data-testid="input-button-radius"
                      />
                    </div>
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
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="image-width">Width</Label>
                      <Input
                        id="image-width"
                        value={selectedComponentData.props.width || '100%'}
                        onChange={(e) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, width: e.target.value }
                        })}
                        data-testid="input-image-width"
                      />
                    </div>
                    <div>
                      <Label htmlFor="image-height">Height</Label>
                      <Input
                        id="image-height"
                        value={selectedComponentData.props.height || 'auto'}
                        onChange={(e) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, height: e.target.value }
                        })}
                        data-testid="input-image-height"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Image Tools</Label>
                    <div className="grid grid-cols-3 gap-2">
                      <Button variant="outline" size="sm" data-testid="button-image-crop">
                        <i className="fas fa-crop mr-1"></i>
                        Crop
                      </Button>
                      <Button variant="outline" size="sm" data-testid="button-image-rotate">
                        <i className="fas fa-redo mr-1"></i>
                        Rotate
                      </Button>
                      <Button variant="outline" size="sm" data-testid="button-image-flip">
                        <i className="fas fa-exchange-alt mr-1"></i>
                        Flip
                      </Button>
                    </div>
                  </div>
                </>
              )}

              {selectedComponentData.type === 'spacer' && (
                <>
                  <div>
                    <Label htmlFor="spacer-height">Thickness (Height)</Label>
                    <div className="space-y-2">
                      <Input
                        id="spacer-height"
                        value={selectedComponentData.props.height || '20px'}
                        onChange={(e) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, height: e.target.value }
                        })}
                        data-testid="input-spacer-height"
                      />
                      <Slider
                        value={[parseInt(selectedComponentData.props.height?.replace('px', '') || '20')]}
                        onValueChange={([value]) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, height: `${value}px` }
                        })}
                        max={200}
                        min={5}
                        step={5}
                        className="w-full"
                        data-testid="slider-spacer-height"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="spacer-bg">Background Color</Label>
                    <Input
                      id="spacer-bg"
                      type="color"
                      value={selectedComponentData.props.backgroundColor || '#transparent'}
                      onChange={(e) => updateComponent(selectedComponent!, {
                        props: { ...selectedComponentData.props, backgroundColor: e.target.value }
                      })}
                      data-testid="input-spacer-bg"
                    />
                  </div>
                </>
              )}

              {selectedComponentData.type === 'divider' && (
                <>
                  <div>
                    <Label htmlFor="divider-thickness">Line Thickness</Label>
                    <div className="space-y-2">
                      <Input
                        id="divider-thickness"
                        value={selectedComponentData.props.thickness || '1px'}
                        onChange={(e) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, thickness: e.target.value }
                        })}
                        data-testid="input-divider-thickness"
                      />
                      <Slider
                        value={[parseInt(selectedComponentData.props.thickness?.replace('px', '') || '1')]}
                        onValueChange={([value]) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, thickness: `${value}px` }
                        })}
                        max={10}
                        min={1}
                        step={1}
                        className="w-full"
                        data-testid="slider-divider-thickness"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="divider-color">Line Color</Label>
                      <Input
                        id="divider-color"
                        type="color"
                        value={selectedComponentData.props.color || '#e2e8f0'}
                        onChange={(e) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, color: e.target.value }
                        })}
                        data-testid="input-divider-color"
                      />
                    </div>
                    <div>
                      <Label htmlFor="divider-width">Line Width</Label>
                      <Select
                        value={selectedComponentData.props.width || '100%'}
                        onValueChange={(value) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, width: value }
                        })}
                      >
                        <SelectTrigger data-testid="select-divider-width">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="25%">25%</SelectItem>
                          <SelectItem value="50%">50%</SelectItem>
                          <SelectItem value="75%">75%</SelectItem>
                          <SelectItem value="100%">100%</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </>
              )}

              {selectedComponentData.type === 'columns' && (
                <>
                  <div>
                    <Label htmlFor="columns-count">Number of Columns</Label>
                    <div className="space-y-2">
                      <Select
                        value={selectedComponentData.props.columns?.toString() || '2'}
                        onValueChange={(value) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, columns: parseInt(value) }
                        })}
                      >
                        <SelectTrigger data-testid="select-columns-count">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 Column</SelectItem>
                          <SelectItem value="2">2 Columns</SelectItem>
                          <SelectItem value="3">3 Columns</SelectItem>
                          <SelectItem value="4">4 Columns</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="columns-gap">Column Gap</Label>
                    <Input
                      id="columns-gap"
                      value={selectedComponentData.props.gap || '16px'}
                      onChange={(e) => updateComponent(selectedComponent!, {
                        props: { ...selectedComponentData.props, gap: e.target.value }
                      })}
                      data-testid="input-columns-gap"
                    />
                  </div>
                </>
              )}

              {selectedComponentData.type === 'menu' && (
                <>
                  <div>
                    <Label>Menu Layout</Label>
                    <Select
                      value={selectedComponentData.props.layout || 'horizontal'}
                      onValueChange={(value) => updateComponent(selectedComponent!, {
                        props: { ...selectedComponentData.props, layout: value }
                      })}
                    >
                      <SelectTrigger data-testid="select-menu-layout">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="horizontal">Horizontal</SelectItem>
                        <SelectItem value="vertical">Vertical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="menu-bg">Background</Label>
                      <Input
                        id="menu-bg"
                        type="color"
                        value={selectedComponentData.props.backgroundColor || '#f8f9fa'}
                        onChange={(e) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, backgroundColor: e.target.value }
                        })}
                        data-testid="input-menu-bg"
                      />
                    </div>
                    <div>
                      <Label htmlFor="menu-text-color">Text Color</Label>
                      <Input
                        id="menu-text-color"
                        type="color"
                        value={selectedComponentData.props.textColor || '#333333'}
                        onChange={(e) => updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, textColor: e.target.value }
                        })}
                        data-testid="input-menu-text-color"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Menu Items</Label>
                    {(selectedComponentData.props.items || []).map((item: any, index: number) => (
                      <div key={index} className="grid grid-cols-2 gap-2">
                        <Input
                          placeholder="Menu text"
                          value={item.text}
                          onChange={(e) => {
                            const newItems = [...(selectedComponentData.props.items || [])];
                            newItems[index] = { ...item, text: e.target.value };
                            updateComponent(selectedComponent!, {
                              props: { ...selectedComponentData.props, items: newItems }
                            });
                          }}
                        />
                        <Input
                          placeholder="URL"
                          value={item.url}
                          onChange={(e) => {
                            const newItems = [...(selectedComponentData.props.items || [])];
                            newItems[index] = { ...item, url: e.target.value };
                            updateComponent(selectedComponent!, {
                              props: { ...selectedComponentData.props, items: newItems }
                            });
                          }}
                        />
                      </div>
                    ))}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => {
                        const newItems = [...(selectedComponentData.props.items || []), { text: 'New Item', url: '#' }];
                        updateComponent(selectedComponent!, {
                          props: { ...selectedComponentData.props, items: newItems }
                        });
                      }}
                      data-testid="button-add-menu-item"
                    >
                      <i className="fas fa-plus mr-1"></i>
                      Add Item
                    </Button>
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
              {(mergeFields && Array.isArray(mergeFields) ? mergeFields : []).map((field: any) => (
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
              ))}
              {(!mergeFields || !Array.isArray(mergeFields) || mergeFields.length === 0) && [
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
