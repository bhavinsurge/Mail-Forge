import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useTemplates, useCreateTemplate, useDeleteTemplate } from '@/hooks/use-templates';
import { useToast } from '@/hooks/use-toast';
import { EmailTemplate } from '@/types/email';

interface TemplateModalProps {
  onClose: () => void;
  onSelectTemplate: (template: EmailTemplate) => void;
}

export function TemplateModal({ onClose, onSelectTemplate }: TemplateModalProps) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState('');
  const { data: templates, isLoading } = useTemplates();
  const createTemplate = useCreateTemplate();
  const deleteTemplate = useDeleteTemplate();
  const { toast } = useToast();

  const handleCreateTemplate = async () => {
    if (!newTemplateName) {
      toast({
        title: "Validation Error",
        description: "Template name is required.",
        variant: "destructive",
      });
      return;
    }

    try {
      const newTemplate = await createTemplate.mutateAsync({
        name: newTemplateName,
        subject: 'New Email Template',
        preheader: 'Template description',
        content: [],
        isAMP: false,
        userId: 'demo-user-123',
      });

      onSelectTemplate(newTemplate);
      toast({
        title: "Template created",
        description: "Your new template has been created successfully.",
      });
    } catch (error) {
      toast({
        title: "Creation failed",
        description: "Failed to create template. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteTemplate = async (id: string) => {
    try {
      await deleteTemplate.mutateAsync(id);
      toast({
        title: "Template deleted",
        description: "Template has been deleted successfully.",
      });
    } catch (error) {
      toast({
        title: "Delete failed",
        description: "Failed to delete template. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl" data-testid="modal-templates">
        <DialogHeader>
          <DialogTitle>Template Manager</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {!showCreateForm ? (
            <>
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-slate-700">My Templates</h3>
                <Button onClick={() => setShowCreateForm(true)} data-testid="button-show-create-form">
                  <i className="fas fa-plus mr-2"></i>
                  New Template
                </Button>
              </div>

              <div className="space-y-3 max-h-64 overflow-y-auto">
                {isLoading ? (
                  <div className="text-center py-8 text-slate-500">Loading templates...</div>
                ) : templates?.length > 0 ? (
                  templates.map((template: any) => (
                    <div
                      key={template.id}
                      className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-primary-200 transition-colors"
                      data-testid={`template-item-${template.id}`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-8 bg-slate-100 rounded flex items-center justify-center">
                          <i className="fas fa-envelope text-slate-400"></i>
                        </div>
                        <div>
                          <div className="font-medium text-slate-800">{template.name}</div>
                          <div className="text-sm text-slate-500">
                            {template.updatedAt ? new Date(template.updatedAt).toLocaleDateString() : 'Recently created'}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onSelectTemplate(template)}
                          data-testid={`button-select-template-${template.id}`}
                        >
                          <i className="fas fa-edit"></i>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onSelectTemplate({ ...template, id: undefined, name: `${template.name} (Copy)` })}
                          data-testid={`button-duplicate-template-${template.id}`}
                        >
                          <i className="fas fa-copy"></i>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteTemplate(template.id)}
                          className="text-red-600 hover:text-red-700"
                          data-testid={`button-delete-template-${template.id}`}
                        >
                          <i className="fas fa-trash"></i>
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-slate-500">
                    No templates found. Create your first template!
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <h3 className="font-medium text-slate-700">Create New Template</h3>
              <div>
                <Label htmlFor="template-name">Template Name</Label>
                <Input
                  id="template-name"
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  placeholder="Enter template name..."
                  data-testid="input-template-name"
                />
              </div>
              <div className="flex space-x-2">
                <Button
                  onClick={handleCreateTemplate}
                  disabled={createTemplate.isPending}
                  data-testid="button-create-template"
                >
                  Create Template
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCreateForm(false)}
                  data-testid="button-cancel-create"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200">
            <Button variant="outline" onClick={onClose} data-testid="button-close-modal">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
