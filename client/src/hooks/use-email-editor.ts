import { useState, useCallback } from 'react';
import { EmailComponent, EmailTemplate, DeviceType } from '@/types/email';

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

  const updateTemplate = useCallback((updates: Partial<EmailTemplate>) => {
    setCurrentTemplate(prev => ({ ...prev, ...updates }));
  }, []);

  const addComponent = useCallback((component: EmailComponent, index?: number) => {
    setCurrentTemplate(prev => {
      const newContent = [...prev.content];
      if (index !== undefined) {
        newContent.splice(index, 0, component);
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

      return { ...prev, content: updateComponentRecursive(prev.content) };
    });
  }, []);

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

  return {
    currentTemplate,
    selectedComponent,
    currentDevice,
    zoom,
    devices: DEVICES,
    updateTemplate,
    addComponent,
    updateComponent,
    removeComponent,
    duplicateComponent,
    moveComponent,
    setSelectedComponent,
    setCurrentDevice,
    setZoom,
    setCurrentTemplate,
  };
}
