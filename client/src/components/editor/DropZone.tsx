import { useDrop } from 'react-dnd';
import { useEmailEditor } from '@/hooks/use-email-editor';

interface DropZoneProps {
  position: 'before' | 'after';
  targetId: string;
  emailEditor: ReturnType<typeof useEmailEditor>;
}

export function DropZone({ position, targetId, emailEditor }: DropZoneProps) {
  const { addComponentAtPosition } = emailEditor;

  const [{ isOver }, drop] = useDrop({
    accept: 'component',
    drop: (item: { type: string }) => {
      const targetIndex = emailEditor.currentTemplate.content.findIndex(c => c.id === targetId);
      const insertIndex = position === 'before' ? targetIndex : targetIndex + 1;
      
      emailEditor.addComponentByType(item.type, insertIndex);
      return { dropZone: 'between-components' };
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  if (!isOver) {
    return (
      <div 
        ref={drop}
        className="h-2 hover:h-8 transition-all duration-200 group cursor-pointer"
        data-testid={`drop-zone-${position}-${targetId}`}
      >
        <div className="h-full bg-transparent group-hover:bg-blue-100 group-hover:border-2 group-hover:border-dashed group-hover:border-blue-300 rounded-lg flex items-center justify-center">
          <div className="hidden group-hover:flex items-center text-blue-600 text-xs">
            <i className="fas fa-plus mr-1"></i>
            Drop here
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={drop}
      className="h-16 bg-blue-100 border-2 border-dashed border-blue-400 rounded-lg flex items-center justify-center"
      data-testid={`drop-zone-active-${position}-${targetId}`}
    >
      <div className="flex items-center text-blue-600 font-medium">
        <i className="fas fa-plus mr-2"></i>
        Drop component here
      </div>
    </div>
  );
}