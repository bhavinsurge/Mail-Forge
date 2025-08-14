interface AMPFormComponentProps {
  fields?: Array<{ type: string; label: string; name: string; required?: boolean }>;
  submitText?: string;
}

export function AMPFormComponent({ 
  fields = [
    { type: 'email', label: 'Email', name: 'email', required: true },
    { type: 'text', label: 'Name', name: 'name', required: true }
  ],
  submitText = 'Subscribe'
}: AMPFormComponentProps) {
  return (
    <div className="p-4" data-testid="amp-form-component">
      <form className="space-y-4">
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
              className="w-full px-3 py-2 border border-slate-200 rounded focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        ))}
        <button
          type="submit"
          className="w-full bg-primary-500 text-white py-2 px-4 rounded hover:bg-primary-600 transition-colors"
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
