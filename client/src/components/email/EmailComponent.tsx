import { useDrag, useDrop } from 'react-dnd';
import { useEmailEditor } from '@/hooks/use-email-editor';
import { TextComponent } from './components/TextComponent';
import { ImageComponent } from './components/ImageComponent';
import { ButtonComponent } from './components/ButtonComponent';
import { SpacerComponent } from './components/SpacerComponent';
import { DividerComponent } from './components/DividerComponent';
import { ColumnsComponent } from './components/ColumnsComponent';
import { SocialComponent } from './components/SocialComponent';
import { AMPAccordionComponent } from './components/AMPAccordionComponent';
import { AMPFormComponent } from './components/AMPFormComponent';
import { TimerComponent } from './components/TimerComponent';
import { CarouselComponent } from './components/CarouselComponent';

interface EmailComponentProps {
  component: any;
  emailEditor: ReturnType<typeof useEmailEditor>;
}

export function EmailComponent({ component, emailEditor }: EmailComponentProps) {
  const { selectedComponent, setSelectedComponent, moveComponent } = emailEditor;

  const [{ isDragging }, drag] = useDrag({
    type: 'email-component',
    item: { id: component.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [{ isOver }, drop] = useDrop({
    accept: 'email-component',
    hover: (item: { id: string }) => {
      if (item.id !== component.id) {
        moveComponent(item.id, component.id);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const isSelected = selectedComponent === component.id;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedComponent(component.id);
  };

  const ComponentRenderer = () => {
    switch (component.type) {
      case 'text':
        return <TextComponent {...component.props} />;
      case 'image':
        return <ImageComponent {...component.props} />;
      case 'button':
        return <ButtonComponent {...component.props} />;
      case 'spacer':
        return <SpacerComponent {...component.props} />;
      case 'divider':
        return <DividerComponent {...component.props} />;
      case 'columns':
        return <ColumnsComponent {...component.props} />;
      case 'social':
        return <SocialComponent {...component.props} />;
      case 'amp-accordion':
        return <AMPAccordionComponent {...component.props} />;
      case 'amp-form':
        return <AMPFormComponent {...component.props} />;
      case 'timer':
        return <TimerComponent {...component.props} />;
      case 'carousel':
        return <CarouselComponent {...component.props} />;
      default:
        return (
          <div className="p-4 bg-slate-100 text-slate-600 text-center">
            Unknown component: {component.type}
          </div>
        );
    }
  };

  return (
    <div
      ref={(node) => drag(drop(node))}
      onClick={handleClick}
      className={`relative group cursor-pointer transition-all duration-200 ${
        isSelected ? 'ring-2 ring-primary-500 ring-offset-2' : ''
      } ${isDragging ? 'opacity-50' : ''} ${isOver ? 'bg-blue-50' : ''}`}
      data-testid={`email-component-${component.id}`}
    >
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute -top-6 left-0 bg-primary-500 text-white px-2 py-1 text-xs rounded z-10">
          {component.type}
        </div>
      )}

      {/* Component Content */}
      <ComponentRenderer />

      {/* Hover Actions */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black bg-opacity-5 flex items-center justify-center">
        <div className="bg-white rounded shadow-lg border p-1 flex space-x-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              emailEditor.duplicateComponent(component.id);
            }}
            className="p-1 text-slate-600 hover:text-green-600 transition-colors"
            title="Duplicate"
            data-testid={`button-duplicate-${component.id}`}
          >
            <i className="fas fa-copy text-sm"></i>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              emailEditor.removeComponent(component.id);
            }}
            className="p-1 text-slate-600 hover:text-red-600 transition-colors"
            title="Delete"
            data-testid={`button-delete-${component.id}`}
          >
            <i className="fas fa-trash text-sm"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
