interface AMPFormComponentProps {
  fields?: Array<{ type: string; label: string; name: string; required?: boolean }>;
  submitText?: string;
  action?: string;
  margin?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export function AMPFormComponent({ 
  fields = [
    { type: 'email', label: 'Email', name: 'email', required: true },
    { type: 'text', label: 'Name', name: 'name', required: true }
  ],
  submitText = 'Subscribe',
  action = '/api/submit',
  margin = '10px 0',
  isSelected = false,
  onClick
}: AMPFormComponentProps) {
  return (
    <div 
      className={`cursor-pointer transition-all duration-200 hover:bg-blue-50 ${
        isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
      }`}
      style={{ margin, padding: '8px' }}
      onClick={onClick}
      data-testid="amp-form-component"
    >
      <form className="space-y-4 bg-white p-4 rounded border" onSubmit={(e) => e.preventDefault()}>
        {fields.map((field, index) => (
          <div key={index}>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type={field.type}
              name={field.name}
              required={field.required}
              placeholder={`Enter your ${field.label.toLowerCase()}`}
              className="w-full px-3 py-2 border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        ))}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors font-medium"
        >
          {submitText}
        </button>
      </form>
      <div className="mt-2 text-xs text-amber-600 flex items-center">
        <i className="fas fa-bolt mr-1"></i>
        AMP Form Component
      </div>
    </div>
  );
}
