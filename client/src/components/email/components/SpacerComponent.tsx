interface SpacerComponentProps {
  height?: string;
  backgroundColor?: string;
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function SpacerComponent({ 
  height = '20px',
  backgroundColor = 'transparent',
  margin = '0',
  isSelected = false,
  onClick
}: SpacerComponentProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 relative ${
        isSelected ? 'ring-2 ring-blue-500' : ''
      }`}
      style={{ height, backgroundColor, margin }}
      onClick={onClick}
      data-testid="spacer-component"
    >
      {isSelected && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded">
            Spacer ({height})
          </div>
        </div>
      )}
    </div>
  );
}
