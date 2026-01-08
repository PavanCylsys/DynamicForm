import { useState } from 'react'
import Button from './ui/Button'


function SchemaEditor({ schemaInput, onSchemaChange, onInputChange }) {
  const [error, setError] = useState(null)

  const handleApply = () => {
    try {
      const parsed = JSON.parse(schemaInput)
      
      if (!parsed || typeof parsed !== 'object') {
        throw new Error('Schema must be an object')
      }
      
      if (!Array.isArray(parsed.fields)) {
        throw new Error('Schema must have a "fields" array')
      }
      
  
      parsed.fields.forEach((field, index) => {
        if (!field.name || !field.type) {
          throw new Error(`Field at index ${index} must have "name" and "type" properties`)
        }
      })
      
      setError(null)
      onSchemaChange(parsed)
    } catch (err) {
      setError(err.message || 'Invalid JSON schema. Please check your input.')
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-100">
          JSON Schema
        </h2>
        <span className="text-[11px] uppercase tracking-wide text-slate-400">
          Editable
        </span>
      </div>
      
      {error && (
        <div className="rounded-lg bg-red-950/40 border border-red-700/70 p-2">
          <p className="text-xs text-red-300">{error}</p>
        </div>
      )}
      
      <textarea
        value={schemaInput}
        onChange={(e) => {
          setError(null)
          onInputChange(e.target.value)
        }}
        rows="16"
        className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs font-mono text-slate-100 shadow-inner outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50"
        placeholder="Enter JSON schema..."
      />
      
      <Button
        variant="success"
        size="sm"
        onClick={handleApply}
        className="font-semibold"
      >
        Apply Schema
      </Button>
    </div>
  )
}

export default SchemaEditor
