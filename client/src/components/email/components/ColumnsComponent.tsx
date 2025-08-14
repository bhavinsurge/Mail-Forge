interface ColumnsComponentProps {
  columns?: number;
  gap?: string;
  margin?: string;
  children?: any[];
  isSelected?: boolean;
  onClick?: () => void;
}

export function ColumnsComponent({ 
  columns = 2, 
  gap = '16px', 
  margin = '10px 0',
  children = [],
  isSelected = false,
  onClick
}: ColumnsComponentProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ margin, padding: '8px' }}
      onClick={onClick}
      data-testid="columns-component"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap
        }}
      >
        {Array.from({ length: columns }).map((_, index) => (
          <div 
            key={index}
            className="min-h-24 border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-500 bg-slate-50"
          >
            <div className="text-center">
              <i className="fas fa-plus text-lg mb-1"></i>
              <p className="text-sm">Column {index + 1}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
