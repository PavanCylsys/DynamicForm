import { FIELD_TYPES } from '../constants/schema'
import { getDefaultFieldValue } from '../utils/validation'

function DynamicFormField({
  field,
  value,
  error,
  onChange,
  onRemove,
  showRemove = false,
  parentPath = ''
}) {
  const fieldPath = parentPath ? `${parentPath}.${field.name}` : field.name
  const inputClasses = `block w-full rounded-lg border bg-slate-950/70 px-3 py-2 text-sm text-slate-100 shadow-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
    error
      ? 'border-red-500 focus:ring-red-500'
      : 'border-slate-700 focus:ring-indigo-500'
  }`

  
  const renderField = () => {
    switch (field.type) {
      case FIELD_TYPES.TEXT:
      case FIELD_TYPES.EMAIL:
      case FIELD_TYPES.NUMBER:
        return (
          <input
            type={field.type}
            id={fieldPath}
            name={fieldPath}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={field.placeholder}
            className={inputClasses}
            aria-invalid={!!error}
            aria-describedby={error ? `${fieldPath}-error` : undefined}
          />
        )

      case FIELD_TYPES.TEXTAREA:
        return (
          <textarea
            id={fieldPath}
            name={fieldPath}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={field.placeholder}
            rows={4}
            className={`${inputClasses} resize-y`}
            aria-invalid={!!error}
            aria-describedby={error ? `${fieldPath}-error` : undefined}
          />
        )

      case FIELD_TYPES.SELECT:
        return (
          <select
            id={fieldPath}
            name={fieldPath}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={inputClasses}
            aria-invalid={!!error}
            aria-describedby={error ? `${fieldPath}-error` : undefined}
          >
            <option value="">Select {field.label}</option>
            {field.options?.map((option, idx) => (
              <option key={idx} value={option}>
                {option}
              </option>
            ))}
          </select>
        )

      case FIELD_TYPES.CHECKBOX:
        return (
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id={fieldPath}
              name={fieldPath}
              checked={value}
              onChange={(e) => onChange(e.target.checked)}
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-indigo-500 focus:ring-indigo-500"
              aria-invalid={!!error}
              aria-describedby={error ? `${fieldPath}-error` : undefined}
            />
            <label htmlFor={fieldPath} className="text-sm text-slate-100">
              {field.label}
            </label>
          </div>
        )

      case FIELD_TYPES.NESTED:
        return (
          <div className="space-y-3 rounded-lg border border-slate-800 bg-slate-950/60 p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {field.label}
            </p>
            {field.fields?.map((nestedField, idx) => (
              <DynamicFormField
                key={nestedField.name || idx}
                field={nestedField}
                value={(value || {})[nestedField.name] ?? getDefaultFieldValue(nestedField.type)}
                error={error}
                onChange={(val) => {
                  const newValue = { ...value, [nestedField.name]: val }
                  onChange(newValue)
                }}
                parentPath={fieldPath}
              />
            ))}
          </div>
        )

      default:
        return (
          <input
            type="text"
            id={fieldPath}
            name={fieldPath}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={field.placeholder}
            className={inputClasses}
            aria-invalid={!!error}
            aria-describedby={error ? `${fieldPath}-error` : undefined}
          />
        )
    }
  }

  const shouldShowLabel = field.type !== FIELD_TYPES.CHECKBOX && field.type !== FIELD_TYPES.NESTED

  return (
    <div className="relative space-y-1">
      {shouldShowLabel && (
        <label
          htmlFor={fieldPath}
          className="flex items-center justify-between text-xs font-medium text-slate-100"
        >
          <span>{field.label}</span>
          {field.required && (
            <span className="ml-1 text-red-400" aria-label="required">
              *
            </span>
          )}
        </label>
      )}
      
      {renderField()}
      
      {error && (
        <span
          id={`${fieldPath}-error`}
          className="text-xs text-red-400"
          role="alert"
        >
          {error}
        </span>
      )}
      
      {showRemove && onRemove && (
        <button
          type="button"
          className="absolute -right-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-slate-300 shadow-sm ring-1 ring-slate-600 hover:bg-red-600 hover:text-white hover:ring-red-500 transition-colors"
          onClick={onRemove}
          title="Remove field"
          aria-label={`Remove ${field.label} field`}
        >
          ×
        </button>
      )}
    </div>
  )
}

export default DynamicFormField
