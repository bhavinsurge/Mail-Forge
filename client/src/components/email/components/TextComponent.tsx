interface TextComponentProps {
  content?: string;
  fontSize?: string;
  color?: string;
  textAlign?: 'left' | 'center' | 'right';
  fontWeight?: string;
}

export function TextComponent({ 
  content = 'Your text here', 
  fontSize = '16px', 
  color = '#000000',
  textAlign = 'left',
  fontWeight = 'normal'
}: TextComponentProps) {
  return (
    <div 
      className="p-4"
      style={{ 
        fontSize, 
        color, 
        textAlign, 
        fontWeight 
      }}
      data-testid="text-component"
      dangerouslySetInnerHTML={{ 
        __html: content.replace(/\{\{(\w+)\}\}/g, '<span class="bg-blue-100 text-blue-800 px-1 rounded">{{$1}}</span>')
      }}
    />
  );
}
