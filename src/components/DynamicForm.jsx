import { useFormState } from '../hooks/useFormState'
import { useFormValidation } from '../hooks/useFormValidation'
import SchemaEditor from './SchemaEditor'
import FormPreview from './FormPreview'
import DataPreview from './DataPreview'
import Button from './ui/Button'


function DynamicForm() {
  const {
    schema,
    formData,
    errors,
    submittedData,
    schemaInput,
    showSchemaEditor,
    setSchemaInput,
    setShowSchemaEditor,
    updateSchema,
    handleFieldChange,
    setValidationErrors,
    handleSubmitSuccess,
    resetForm,
    addField,
    removeField
  } = useFormState()

  const { validate } = useFormValidation(schema, formData)

  const handleSubmit = (e) => {
    e.preventDefault()
    const { isValid, errors: validationErrors } = validate()
    
    if (isValid) {
      handleSubmitSuccess(formData)
    } else {
      setValidationErrors(validationErrors)
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto bg-slate-900/70 border border-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 space-y-6">
    
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
            Dynamic Form Generator
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Define a JSON schema and instantly render a fully functional form.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowSchemaEditor(!showSchemaEditor)}
          >
            {showSchemaEditor ? 'Hide Schema Editor' : 'Show Schema Editor'}
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={addField}
          >
            + Add Field
          </Button>
        </div>
      </header>

  
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
       
        <div className="space-y-4">
          {showSchemaEditor && (
            <SchemaEditor
              schemaInput={schemaInput}
              onSchemaChange={updateSchema}
              onInputChange={setSchemaInput}
            />
          )}

          <FormPreview
            schema={schema}
            formData={formData}
            errors={errors}
            onFieldChange={handleFieldChange}
            onRemoveField={removeField}
            onSubmit={handleSubmit}
            onReset={resetForm}
          />
        </div>

      
        <DataPreview
          formData={formData}
          submittedData={submittedData}
        />
      </div>
    </div>
  )
}

export default DynamicForm
