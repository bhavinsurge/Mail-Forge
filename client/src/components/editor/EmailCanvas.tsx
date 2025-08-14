import { useDrop } from 'react-dnd';
import { useEmailEditor } from '@/hooks/use-email-editor';
import { EmailComponent } from '../email/EmailComponent';
import { DropZone } from './DropZone';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface EmailCanvasProps {
  emailEditor: ReturnType<typeof useEmailEditor>;
}

export function EmailCanvas({ emailEditor }: EmailCanvasProps) {
  const { currentTemplate, currentDevice, zoom, setZoom } = emailEditor;

  const [{ isOver }, drop] = useDrop({
    accept: 'component',
    drop: (item: { type: string }) => {
      // Only add to end if canvas is empty or no specific drop zone was targeted
      if (currentTemplate.content.length === 0) {
        emailEditor.addComponentByType(item.type);
      }
      return { dropZone: 'canvas' };
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const handleZoomIn = () => setZoom(Math.min(zoom + 25, 200));
  const handleZoomOut = () => setZoom(Math.max(zoom - 25, 50));

  return (
    <main className="flex-1 flex flex-col bg-slate-100 canvas-area">
      <div className="flex-1 p-6 overflow-auto" ref={drop}>
        <div className="max-w-2xl mx-auto">
          <div
            className={`email-preview bg-white rounded-lg overflow-hidden transition-all duration-200 ${currentDevice.className}`}
            style={{ 
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'top center',
              width: `${currentDevice.width}px`,
              maxWidth: 'none',
              margin: '0 auto'
            }}
            data-testid="email-canvas"
          >
            {/* Email Header */}
            <div className="bg-slate-800 px-6 py-4 flex items-center justify-between">
              <div className="text-white">
                <div className="text-sm font-medium" data-testid="text-email-subject">
                  {currentTemplate.subject}
                </div>
                <div className="text-xs text-slate-300" data-testid="text-email-preheader">
                  {currentTemplate.preheader}
                </div>
              </div>
              <div className="text-slate-400">
                <i className="fas fa-ellipsis-v"></i>
              </div>
            </div>

            {/* Email Content Area */}
            <div className="min-h-96" data-testid="email-content-area">
              {currentTemplate.content.length === 0 ? (
                <div className="p-8 text-center text-slate-500">
                  <i className="fas fa-plus-circle text-2xl mb-2"></i>
                  <p>Drag components here to build your email</p>
                </div>
              ) : (
                <>
                  {currentTemplate.content.map((component, index) => (
                    <div key={component.id}>
                      {/* Drop zone before each component */}
                      <DropZone 
                        position="before" 
                        targetId={component.id}
                        emailEditor={emailEditor}
                      />
                      <EmailComponent
                        component={component}
                        emailEditor={emailEditor}
                      />
                      {/* Drop zone after last component */}
                      {index === currentTemplate.content.length - 1 && (
                        <DropZone 
                          position="after" 
                          targetId={component.id}
                          emailEditor={emailEditor}
                        />
                      )}
                    </div>
                  ))}
                </>
              )}
              
              {/* Fallback drop zone when empty */}
              {currentTemplate.content.length === 0 && isOver && (
                <div className="p-8 border-2 border-dashed border-primary-300 bg-primary-50 rounded-lg text-center text-primary-600">
                  <i className="fas fa-plus-circle text-2xl mb-2"></i>
                  <p>Drop component here to add it to your email</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Toolbar */}
      <div className="bg-white border-t border-slate-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-slate-600">Zoom:</span>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={handleZoomOut} data-testid="button-zoom-out">
              <i className="fas fa-search-minus"></i>
            </Button>
            <span className="text-sm font-medium px-2" data-testid="text-zoom-level">{zoom}%</span>
            <Button variant="ghost" size="sm" onClick={handleZoomIn} data-testid="button-zoom-in">
              <i className="fas fa-search-plus"></i>
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm text-slate-600">
            <i className="fas fa-eye"></i>
            <span data-testid="text-canvas-dimensions">{currentDevice.width}px × Auto</span>
          </div>
        </div>
      </div>
    </main>
  );
}
