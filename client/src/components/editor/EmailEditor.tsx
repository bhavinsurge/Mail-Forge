import { useState } from 'react';
import { TopToolbar } from './TopToolbar';
import { ComponentsPanel } from './ComponentsPanel';
import { EmailCanvas } from './EmailCanvas';
import { PropertiesPanel } from './PropertiesPanel';
import { TemplateModal } from './TemplateModal';
import { useEmailEditor } from '@/hooks/use-email-editor';

export function EmailEditor() {
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const emailEditor = useEmailEditor();

  return (
    <div className="h-screen flex flex-col">
      <TopToolbar 
        emailEditor={emailEditor}
        onShowTemplates={() => setShowTemplateModal(true)}
      />
      
      <div className="flex-1 flex overflow-hidden">
        <ComponentsPanel emailEditor={emailEditor} />
        
        <EmailCanvas emailEditor={emailEditor} />
        
        <PropertiesPanel emailEditor={emailEditor} />
      </div>

      {showTemplateModal && (
        <TemplateModal 
          onClose={() => setShowTemplateModal(false)}
          onSelectTemplate={(template) => {
            emailEditor.setCurrentTemplate(template);
            setShowTemplateModal(false);
          }}
        />
      )}
    </div>
  );
}
