interface AMPAccordionComponentProps {
  items?: Array<{ title: string; content: string }>;
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function AMPAccordionComponent({ 
  items = [
    { title: 'Section 1', content: 'Content for section 1' },
    { title: 'Section 2', content: 'Content for section 2' }
  ],
  margin = '10px 0',
  isSelected = false,
  onClick
}: AMPAccordionComponentProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ margin, padding: '8px' }}
      onClick={onClick}
      data-testid="amp-accordion-component"
    >
      <div className="border border-slate-200 rounded">
        {items.map((item, index) => (
          <div key={index} className="border-b border-slate-200 last:border-b-0">
            <div className="p-3 bg-slate-50 font-medium text-slate-800 flex items-center justify-between cursor-pointer hover:bg-slate-100">
              {item.title}
              <i className="fas fa-chevron-down text-slate-500"></i>
            </div>
            <div className="p-3 text-slate-600 bg-white">
              {item.content}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 text-xs text-amber-600 flex items-center">
        <i className="fas fa-bolt mr-1"></i>
        AMP Accordion Component
      </div>
    </div>
  );
}
