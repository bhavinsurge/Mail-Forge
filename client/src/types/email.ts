export interface EmailComponent {
  id: string;
  type: string;
  props: Record<string, any>;
  children?: EmailComponent[];
}

export interface EmailTemplate {
  id?: string;
  name: string;
  description?: string;
  subject: string;
  preheader: string;
  content: EmailComponent[];
  isAMP: boolean;
  userId?: string;
}

export interface DeviceType {
  id: string;
  name: string;
  icon: string;
  width: number;
  className: string;
}

export interface ComponentType {
  id: string;
  name: string;
  icon: string;
  category: string;
  defaultProps: Record<string, any>;
}

export interface MergeTag {
  id: string;
  name: string;
  displayName: string;
  defaultValue?: string;
  type: 'text' | 'email' | 'date' | 'number';
}
