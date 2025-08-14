interface ButtonComponentProps {
  text?: string;
  url?: string;
  backgroundColor?: string;
  color?: string;
  borderRadius?: string;
  padding?: string;
}

export function ButtonComponent({ 
  text = 'Click here', 
  url = '#', 
  backgroundColor = '#2563EB', 
  color = '#ffffff',
  borderRadius = '6px',
  padding = '12px 24px'
}: ButtonComponentProps) {
  return (
    <div className="p-4 text-center">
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
        data-testid="button-component"
      >
        {text}
      </a>
    </div>
  );
}
