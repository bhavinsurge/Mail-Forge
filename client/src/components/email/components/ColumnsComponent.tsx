interface ColumnsComponentProps {
  columns?: number;
  gap?: string;
  children?: any[];
}

export function ColumnsComponent({ columns = 2, gap = '16px', children = [] }: ColumnsComponentProps) {
  return (
    <div 
      className="p-4"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap
      }}
      data-testid="columns-component"
    >
      {Array.from({ length: columns }).map((_, index) => (
        <div 
          key={index}
          className="min-h-24 border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-500"
        >
          Column {index + 1}
        </div>
      ))}
    </div>
  );
}
