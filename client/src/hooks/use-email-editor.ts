import { useState, useCallback } from 'react';
import { EmailComponent, EmailTemplate, DeviceType } from '@/types/email';

// Helper function to create components by type
const createComponentByType = (type: string): EmailComponent => {
  const baseComponent = {
    id: `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type: type as any,
    props: {},
  };

  switch (type) {
    case 'text':
      return {
        ...baseComponent,
        props: { content: 'Your text here', fontSize: '16px', color: '#000000' },
      };
    case 'button':
      return {
        ...baseComponent,
        props: { 
          text: 'Click Here', 
          url: '#', 
          backgroundColor: '#2563EB', 
          color: '#ffffff',
          padding: '12px 24px',
          borderRadius: '6px'
        },
      };
    case 'image':
      return {
        ...baseComponent,
        props: { 
          src: 'https://via.placeholder.com/600x300', 
          alt: 'Image', 
          width: '100%', 
          height: 'auto' 
        },
      };
    case 'spacer':
      return {
        ...baseComponent,
        props: { height: '20px', backgroundColor: 'transparent' },
      };
    case 'divider':
      return {
        ...baseComponent,
        props: { thickness: '1px', color: '#e2e8f0', width: '100%' },
      };
    case 'columns':
      return {
        ...baseComponent,
        props: { columns: 2, gap: '16px' },
        children: [],
      };
    case 'menu':
      return {
        ...baseComponent,
        props: { 
          layout: 'horizontal',
          backgroundColor: '#f8f9fa',
          textColor: '#333333',
          items: [
            { text: 'Home', url: '#' },
            { text: 'About', url: '#' },
            { text: 'Contact', url: '#' }
          ]
        },
      };
    case 'banner':
      return {
        ...baseComponent,
        props: { 
          title: 'Special Offer',
          subtitle: 'Limited time only',
          backgroundColor: '#f59e0b',
          textColor: '#ffffff'
        },
      };
    case 'video':
      return {
        ...baseComponent,
        props: { 
          src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
          title: 'Video',
          width: '100%',
          height: '315px'
        },
      };
    case 'social':
      return {
        ...baseComponent,
        props: { 
          platforms: ['facebook', 'twitter', 'instagram'],
          size: 'medium',
          style: 'rounded'
        },
      };
    default:
      return baseComponent;
  }
};

const DEVICES: DeviceType[] = [
  { id: 'desktop', name: 'Desktop', icon: 'fas fa-desktop', width: 600, className: 'max-w-2xl' },
  { id: 'tablet', name: 'Tablet', icon: 'fas fa-tablet-alt', width: 480, className: 'max-w-lg' },
  { id: 'mobile', name: 'Mobile', icon: 'fas fa-mobile-alt', width: 320, className: 'max-w-sm' },
];

export function useEmailEditor() {
  const [currentTemplate, setCurrentTemplate] = useState<EmailTemplate>({
    name: 'Untitled Template',
    subject: 'Welcome to Our Newsletter!',
    preheader: 'Stay updated with our latest news and offers',
    content: [],
    isAMP: false,
  });

  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [currentDevice, setCurrentDevice] = useState<DeviceType>(DEVICES[0]);
  const [zoom, setZoom] = useState(100);

  // Undo/Redo functionality
  const [history, setHistory] = useState<EmailTemplate[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Add to history whenever template changes (debounced)
  const addToHistory = useCallback((template: EmailTemplate) => {
    setHistory(prev => {
      const newHistory = prev.slice(0, historyIndex + 1);
      newHistory.push({ ...template });
      if (newHistory.length > 50) { // Keep max 50 history items
        newHistory.shift();
        setHistoryIndex(prev => prev - 1);
        return newHistory;
      }
      setHistoryIndex(newHistory.length - 1);
      return newHistory;
    });
  }, [historyIndex]);

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const previousTemplate = history[historyIndex - 1];
      setCurrentTemplate(previousTemplate);
      setHistoryIndex(historyIndex - 1);
    }
  }, [history, historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const nextTemplate = history[historyIndex + 1];
      setCurrentTemplate(nextTemplate);
      setHistoryIndex(historyIndex + 1);
    }
  }, [history, historyIndex]);

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const updateTemplate = useCallback((updates: Partial<EmailTemplate>) => {
    setCurrentTemplate(prev => {
      const newTemplate = { ...prev, ...updates };
      // Add to history for undo/redo
      setTimeout(() => addToHistory(newTemplate), 0);
      return newTemplate;
    });
  }, [addToHistory]);

  const addComponent = useCallback((component: EmailComponent, index?: number) => {
    setCurrentTemplate(prev => {
      const newContent = [...prev.content];
      if (index !== undefined && index >= 0 && index <= newContent.length) {
        newContent.splice(index, 0, component);
      } else {
        newContent.push(component);
      }
      const newTemplate = { ...prev, content: newContent };
      // Add to history for undo/redo
      setTimeout(() => addToHistory(newTemplate), 0);
      return newTemplate;
    });
  }, [addToHistory]);

  const addComponentAtPosition = useCallback((component: EmailComponent, targetId?: string, position: 'before' | 'after' = 'after') => {
    setCurrentTemplate(prev => {
      const newContent = [...prev.content];
      
      if (!targetId) {
        newContent.push(component);
        return { ...prev, content: newContent };
      }

      const targetIndex = newContent.findIndex(c => c.id === targetId);
      if (targetIndex !== -1) {
        const insertIndex = position === 'before' ? targetIndex : targetIndex + 1;
        newContent.splice(insertIndex, 0, component);
      } else {
        newContent.push(component);
      }
      
      return { ...prev, content: newContent };
    });
  }, []);

  const updateComponent = useCallback((id: string, updates: Partial<EmailComponent>) => {
    setCurrentTemplate(prev => {
      const updateComponentRecursive = (components: EmailComponent[]): EmailComponent[] => {
        return components.map(component => {
          if (component.id === id) {
            return { ...component, ...updates };
          }
          if (component.children) {
            return { ...component, children: updateComponentRecursive(component.children) };
          }
          return component;
        });
      };

      const newTemplate = { ...prev, content: updateComponentRecursive(prev.content) };
      // Add to history for undo/redo
      setTimeout(() => addToHistory(newTemplate), 0);
      return newTemplate;
    });
  }, [addToHistory]);

  const removeComponent = useCallback((id: string) => {
    setCurrentTemplate(prev => {
      const removeComponentRecursive = (components: EmailComponent[]): EmailComponent[] => {
        return components.filter(component => {
          if (component.id === id) {
            return false;
          }
          if (component.children) {
            component.children = removeComponentRecursive(component.children);
          }
          return true;
        });
      };

      return { ...prev, content: removeComponentRecursive(prev.content) };
    });
    
    if (selectedComponent === id) {
      setSelectedComponent(null);
    }
  }, [selectedComponent]);

  const duplicateComponent = useCallback((id: string) => {
    setCurrentTemplate(prev => {
      const findAndDuplicateComponent = (components: EmailComponent[]): EmailComponent[] => {
        const newComponents: EmailComponent[] = [];
        
        for (const component of components) {
          newComponents.push(component);
          
          if (component.id === id) {
            const duplicated = {
              ...component,
              id: `${component.id}-copy-${Date.now()}`,
            };
            newComponents.push(duplicated);
          } else if (component.children) {
            component.children = findAndDuplicateComponent(component.children);
          }
        }
        
        return newComponents;
      };

      return { ...prev, content: findAndDuplicateComponent(prev.content) };
    });
  }, []);

  const moveComponent = useCallback((dragId: string, hoverId: string) => {
    setCurrentTemplate(prev => {
      const newContent = [...prev.content];
      const dragIndex = newContent.findIndex(c => c.id === dragId);
      const hoverIndex = newContent.findIndex(c => c.id === hoverId);
      
      if (dragIndex !== -1 && hoverIndex !== -1) {
        const draggedComponent = newContent[dragIndex];
        newContent.splice(dragIndex, 1);
        newContent.splice(hoverIndex, 0, draggedComponent);
      }
      
      return { ...prev, content: newContent };
    });
  }, []);

  const addComponentByType = useCallback((type: string, index?: number) => {
    const component = createComponentByType(type);
    addComponent(component, index);
  }, [addComponent]);

  return {
    currentTemplate,
    selectedComponent,
    currentDevice,
    zoom,
    devices: DEVICES,
    updateTemplate,
    addComponent,
    addComponentAtPosition,
    addComponentByType,
    updateComponent,
    removeComponent,
    duplicateComponent,
    moveComponent,
    setSelectedComponent,
    setCurrentDevice,
    setZoom,
    setCurrentTemplate,
    undo,
    redo,
    canUndo,
    canRedo,
  };
}
