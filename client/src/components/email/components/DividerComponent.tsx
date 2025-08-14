interface DividerComponentProps {
  color?: string;
  thickness?: string;
  width?: string;
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function DividerComponent({ 
  color = '#e2e8f0', 
  thickness = '1px',
  width = '100%',
  margin = '20px 0',
  isSelected = false,
  onClick
}: DividerComponentProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 px-4 ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ margin }}
      onClick={onClick}
      data-testid="divider-component"
    >
      <hr 
        style={{ 
          borderColor: color, 
          borderWidth: thickness,
          borderStyle: 'solid',
          borderTop: 'none',
          margin: 0,
          width
        }}
      />
    </div>
  );
}
