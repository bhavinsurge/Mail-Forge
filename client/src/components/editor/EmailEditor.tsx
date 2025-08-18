import { useState } from 'react';
import { TopToolbar } from './TopToolbar';
import { ComponentsPanel } from './ComponentsPanel';
import { EmailCanvas } from './EmailCanvas';
import { PropertiesPanel } from './PropertiesPanel';
import { TemplateModal } from './TemplateModal';
import { useEmailEditor } from '@/hooks/use-email-editor';
import { TemplateLibrary } from '@/components/advanced/TemplateLibrary';
import { StockImageLibrary } from '@/components/advanced/StockImageLibrary';
import { VersionHistory } from '@/components/advanced/VersionHistory';
import { TeamCollaboration } from '@/components/advanced/TeamCollaboration';
import { EmailTesting } from '@/components/advanced/EmailTesting';
import { BrandKit } from '@/components/advanced/BrandKit';
import { SmartBlocks } from '@/components/advanced/SmartBlocks';

export function EmailEditor() {
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showTemplateLibrary, setShowTemplateLibrary] = useState(false);
  const [showStockImages, setShowStockImages] = useState(false);
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [showTeamCollaboration, setShowTeamCollaboration] = useState(false);
  const [showEmailTesting, setShowEmailTesting] = useState(false);
  const [showBrandKit, setShowBrandKit] = useState(false);
  const [showSmartBlocks, setShowSmartBlocks] = useState(false);
  const emailEditor = useEmailEditor();

  return (
    <div className="h-screen flex flex-col">
      <TopToolbar 
        emailEditor={emailEditor}
        onShowTemplates={() => setShowTemplateLibrary(true)}
        onShowStockImages={() => setShowStockImages(true)}
        onShowVersionHistory={() => setShowVersionHistory(true)}
        onShowTeamCollaboration={() => setShowTeamCollaboration(true)}
        onShowEmailTesting={() => setShowEmailTesting(true)}
        onShowBrandKit={() => setShowBrandKit(true)}
        onShowSmartBlocks={() => setShowSmartBlocks(true)}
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

      {showTemplateLibrary && (
        <TemplateLibrary 
          onClose={() => setShowTemplateLibrary(false)}
          onSelectTemplate={(template) => {
            emailEditor.setCurrentTemplate({
              id: '',
              name: template.name,
              subject: 'Welcome!',
              preheader: template.description,
              content: template.components,
              isAMP: false
            });
            setShowTemplateLibrary(false);
          }}
        />
      )}

      {showStockImages && (
        <StockImageLibrary 
          onClose={() => setShowStockImages(false)}
          onSelectImage={(image) => {
            // Add selected image to current component or canvas
            console.log('Selected image:', image);
            setShowStockImages(false);
          }}
        />
      )}

      {showVersionHistory && (
        <VersionHistory 
          onClose={() => setShowVersionHistory(false)}
        />
      )}

      {showTeamCollaboration && (
        <TeamCollaboration 
          onClose={() => setShowTeamCollaboration(false)}
        />
      )}

      {showEmailTesting && (
        <EmailTesting 
          onClose={() => setShowEmailTesting(false)}
        />
      )}

      {showBrandKit && (
        <BrandKit 
          onClose={() => setShowBrandKit(false)}
        />
      )}

      {showSmartBlocks && (
        <SmartBlocks 
          onClose={() => setShowSmartBlocks(false)}
          onSelectBlock={(block) => {
            // Add smart block to canvas
            console.log('Selected smart block:', block);
            setShowSmartBlocks(false);
          }}
        />
      )}
    </div>
  );
}
