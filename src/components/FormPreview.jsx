import DynamicFormField from './DynamicFormField'
import Button from './ui/Button'
import { getDefaultFieldValue } from '../utils/validation'

function FormPreview({
  schema,
  formData,
  errors,
  onFieldChange,
  onRemoveField,
  onSubmit,
  onReset
}) {
  if (!schema?.fields || !Array.isArray(schema.fields)) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 shadow-sm">
        <p className="text-sm text-slate-400">No fields defined in schema</p>
      </div>
    )
  }

  /**
   * Gets the appropriate value for a field
   */
  const getFieldValue = (field) => {
    if (field.fields) {
      return formData[field.name] || {}
    }
    const value = formData[field.name]
    return value !== undefined ? value : getDefaultFieldValue(field.type)
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 shadow-sm">
      <h2 className="mb-3 text-sm font-semibold text-slate-100">
        Generated Form
      </h2>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        {schema.fields.map((field, index) => (
          <DynamicFormField
            key={field.name || index}
            field={field}
            value={getFieldValue(field)}
            error={errors[field.name]}
            onChange={(value) => onFieldChange(field.name, value)}
            onRemove={() => onRemoveField(index)}
            showRemove={schema.fields.length > 1}
          />
        ))}

        <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-800 mt-2">
          <Button type="submit" variant="primary" size="md" className="font-semibold">
            Submit Form
          </Button>
          <Button type="button" variant="secondary" size="md" onClick={onReset}>
            Reset
          </Button>
        </div>
      </form>
    </div>
  )
}

export default FormPreview
