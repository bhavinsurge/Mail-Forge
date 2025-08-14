interface TextComponentProps {
  content?: string;
  fontSize?: string;
  color?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  fontWeight?: string;
  fontStyle?: string;
  textDecoration?: string;
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function TextComponent({ 
  content = 'Your text here', 
  fontSize = '16px', 
  color = '#000000',
  textAlign = 'left',
  fontWeight = 'normal',
  fontStyle = 'normal',
  textDecoration = 'none',
  margin = '10px 0',
  isSelected = false,
  onClick
}: TextComponentProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ 
        fontSize, 
        color, 
        textAlign, 
        fontWeight,
        fontStyle,
        textDecoration,
        margin,
        padding: '8px',
        minHeight: '24px',
        lineHeight: '1.5'
      }}
      onClick={onClick}
      data-testid="text-component"
      dangerouslySetInnerHTML={{ 
        __html: content.replace(/\{\{(\w+)\}\}/g, '<span class="bg-blue-100 text-blue-800 px-1 rounded">{{$1}}</span>')
      }}
    />
  );
}
