interface MenuComponentProps {
  items?: Array<{ text: string; url: string }>;
  layout?: 'horizontal' | 'vertical';
  backgroundColor?: string;
  textColor?: string;
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function MenuComponent({ 
  items = [
    { text: 'Home', url: '#' },
    { text: 'About', url: '#' },
    { text: 'Services', url: '#' },
    { text: 'Contact', url: '#' }
  ],
  layout = 'horizontal',
  backgroundColor = '#f8f9fa',
  textColor = '#333333',
  margin = '10px 0',
  isSelected = false,
  onClick
}: MenuComponentProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ margin, padding: '8px' }}
      onClick={onClick}
      data-testid="menu-component"
    >
      <nav 
        className={`${layout === 'horizontal' ? 'flex flex-wrap justify-center' : 'flex flex-col'}`}
        style={{ backgroundColor, padding: '12px', borderRadius: '6px' }}
      >
        {items.map((item, index) => (
          <a
            key={index}
            href={item.url}
            className={`${layout === 'horizontal' ? 'mx-4 my-1' : 'my-2'} hover:underline`}
            style={{ 
              color: textColor,
              textDecoration: 'none',
              fontWeight: '500',
              fontSize: '14px'
            }}
          >
            {item.text}
          </a>
        ))}
      </nav>
    </div>
  );
}