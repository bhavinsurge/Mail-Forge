interface DividerComponentProps {
  color?: string;
  thickness?: string;
  margin?: string;
}

export function DividerComponent({ 
  color = '#e2e8f0', 
  thickness = '1px',
  margin = '20px 0'
}: DividerComponentProps) {
  return (
    <div 
      className="px-4"
      style={{ margin }}
    >
      <hr 
        style={{ 
          borderColor: color, 
          borderWidth: thickness,
          borderStyle: 'solid',
          borderTop: 'none',
          margin: 0
        }}
        data-testid="divider-component"
      />
    </div>
  );
}
