interface AMPAccordionComponentProps {
  items?: Array<{ title: string; content: string }>;
}

export function AMPAccordionComponent({ 
  items = [
    { title: 'Accordion Item 1', content: 'Content for item 1' },
    { title: 'Accordion Item 2', content: 'Content for item 2' }
  ]
}: AMPAccordionComponentProps) {
  return (
    <div className="p-4" data-testid="amp-accordion-component">
      <div className="border border-slate-200 rounded">
        {items.map((item, index) => (
          <div key={index} className="border-b border-slate-200 last:border-b-0">
            <div className="p-3 bg-slate-50 font-medium text-slate-800 flex items-center justify-between">
              {item.title}
              <i className="fas fa-chevron-down text-slate-500"></i>
            </div>
            <div className="p-3 text-slate-600">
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
