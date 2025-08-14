interface BannerComponentProps {
  text?: string;
  backgroundColor?: string;
  color?: string;
  padding?: string;
  textAlign?: 'left' | 'center' | 'right';
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function BannerComponent({ 
  text = 'Important announcement!',
  backgroundColor = '#3b82f6',
  color = '#ffffff',
  padding = '16px',
  textAlign = 'center',
  margin = '10px 0',
  isSelected = false,
  onClick
}: BannerComponentProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ margin, padding: '8px' }}
      onClick={onClick}
      data-testid="banner-component"
    >
      <div
        style={{
          backgroundColor,
          color,
          padding,
          textAlign,
          borderRadius: '6px',
          fontWeight: '600'
        }}
      >
        {text}
      </div>
    </div>
  );
}