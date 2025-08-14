interface ButtonComponentProps {
  text?: string;
  url?: string;
  backgroundColor?: string;
  color?: string;
  borderRadius?: string;
  padding?: string;
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function ButtonComponent({ 
  text = 'Click here', 
  url = '#', 
  backgroundColor = '#2563EB', 
  color = '#ffffff',
  borderRadius = '6px',
  padding = '12px 24px',
  margin = '10px 0',
  isSelected = false,
  onClick
}: ButtonComponentProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 text-center ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ margin, padding: '8px' }}
      onClick={onClick}
      data-testid="button-component"
    >
      <a 
        href={url}
        style={{ 
          backgroundColor, 
          color, 
          borderRadius, 
          padding,
          textDecoration: 'none',
          display: 'inline-block',
          fontWeight: '500'
        }}
      >
        {text}
      </a>
    </div>
  );
}
