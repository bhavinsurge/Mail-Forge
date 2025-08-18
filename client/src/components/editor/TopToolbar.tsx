import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { DevicePreview } from './DevicePreview';
import { useEmailEditor } from '@/hooks/use-email-editor';
import { useCreateTemplate, useUpdateTemplate } from '@/hooks/use-templates';
import { useToast } from '@/hooks/use-toast';
import { exportToHTML, exportToAMP } from '@/utils/emailExport';

interface TopToolbarProps {
  emailEditor: ReturnType<typeof useEmailEditor>;
  onShowTemplates: () => void;
  onShowStockImages: () => void;
  onShowVersionHistory: () => void;
  onShowTeamCollaboration: () => void;
  onShowEmailTesting: () => void;
  onShowBrandKit: () => void;
  onShowSmartBlocks: () => void;
}

export function TopToolbar({ 
  emailEditor, 
  onShowTemplates, 
  onShowStockImages, 
  onShowVersionHistory, 
  onShowTeamCollaboration, 
  onShowEmailTesting, 
  onShowBrandKit, 
  onShowSmartBlocks 
}: TopToolbarProps) {
  const { toast } = useToast();
  const createTemplate = useCreateTemplate();
  const updateTemplate = useUpdateTemplate();
  const { undo, redo, canUndo, canRedo } = emailEditor;

  const handleSave = async () => {
    try {
      const templateData = {
        ...emailEditor.currentTemplate,
        userId: 'demo-user-123', // In real app, get from auth context
      };

      if (emailEditor.currentTemplate.id) {
        await updateTemplate.mutateAsync({
          id: emailEditor.currentTemplate.id,
          ...templateData,
        });
      } else {
        await createTemplate.mutateAsync(templateData);
      }

      toast({
        title: "Template saved",
        description: "Your email template has been saved successfully.",
      });
    } catch (error) {
      toast({
        title: "Save failed",
        description: "Failed to save template. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleExport = () => {
    try {
      const html = exportToHTML(emailEditor.currentTemplate);
      const blob = new Blob([html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${emailEditor.currentTemplate.name}.html`;
      a.click();
      URL.revokeObjectURL(url);

      toast({
        title: "Export successful",
        description: "Your email has been exported as HTML.",
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "Failed to export template. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary-500 rounded flex items-center justify-center">
            <i className="fas fa-envelope text-white text-sm"></i>
          </div>
          <span className="font-semibold text-slate-800">Email Builder Pro</span>
        </div>
        
        <Separator orientation="vertical" className="h-6" />
        
        <div className="flex items-center space-x-2">
          <Button 
            size="sm" 
            onClick={handleSave}
            disabled={createTemplate.isPending || updateTemplate.isPending}
            data-testid="button-save"
          >
            <i className="fas fa-save mr-1"></i>
            Save
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={undo} 
            disabled={!canUndo}
            data-testid="button-undo"
          >
            <i className="fas fa-undo mr-1"></i>
            Undo
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={redo} 
            disabled={!canRedo}
            data-testid="button-redo"
          >
            <i className="fas fa-redo mr-1"></i>
            Redo
          </Button>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <DevicePreview emailEditor={emailEditor} />

        <Separator orientation="vertical" className="h-6" />

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" onClick={onShowTemplates} data-testid="button-templates">
            <i className="fas fa-file-alt mr-1"></i>
            Templates
          </Button>
          <Button variant="ghost" size="sm" onClick={onShowSmartBlocks} data-testid="button-smart-blocks">
            <i className="fas fa-cube mr-1"></i>
            Smart Blocks
          </Button>
          <Button variant="ghost" size="sm" onClick={onShowStockImages} data-testid="button-stock-images">
            <i className="fas fa-images mr-1"></i>
            Images
          </Button>
          
          <Separator orientation="vertical" className="h-6" />
          
          <Button variant="ghost" size="sm" onClick={onShowBrandKit} data-testid="button-brand-kit">
            <i className="fas fa-palette mr-1"></i>
            Brand Kit
          </Button>
          <Button variant="ghost" size="sm" onClick={onShowEmailTesting} data-testid="button-email-testing">
            <i className="fas fa-vial mr-1"></i>
            Test Email
          </Button>
          <Button variant="ghost" size="sm" onClick={onShowVersionHistory} data-testid="button-version-history">
            <i className="fas fa-history mr-1"></i>
            History
          </Button>
          <Button variant="ghost" size="sm" onClick={onShowTeamCollaboration} data-testid="button-team-collaboration">
            <i className="fas fa-users mr-1"></i>
            Team
          </Button>
          
          <Separator orientation="vertical" className="h-6" />
          
          <Button variant="ghost" size="sm" onClick={handleExport} data-testid="button-export">
            <i className="fas fa-download mr-1"></i>
            Export
          </Button>
        </div>
      </div>
    </header>
  );
}
