import { useState, useCallback } from 'react'
import { defaultSchema } from '../constants/schema'
import { getDefaultFieldValue } from '../utils/validation'
import { updateNestedField, removeFieldFromData } from '../utils/formHelpers'

export const useFormState = (initialSchema = defaultSchema) => {
  const [schema, setSchema] = useState(initialSchema)
  const [formData, setFormData] = useState({})
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)
  const [schemaInput, setSchemaInput] = useState(JSON.stringify(initialSchema, null, 2))
  const [showSchemaEditor, setShowSchemaEditor] = useState(false)

  
  const updateSchema = useCallback((newSchema) => {
    setSchema(newSchema)
    setFormData({})
    setErrors({})
    setSubmittedData(null)
    setSchemaInput(JSON.stringify(newSchema, null, 2))
  }, [])

  const handleFieldChange = useCallback((fieldName, value, isNested = false, parentPath = '') => {
    if (isNested) {
      setFormData(prev => updateNestedField(prev, parentPath, value))
    } else {
      setFormData(prev => ({
        ...prev,
        [fieldName]: value
      }))
    }
    const errorKey = isNested ? parentPath : fieldName
    if (errors[errorKey]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[errorKey]
        return newErrors
      })
    }
  }, [errors])


  const setValidationErrors = useCallback((newErrors) => {
    setErrors(newErrors)
  }, [])


  const handleSubmitSuccess = useCallback((data) => {
    setSubmittedData(JSON.parse(JSON.stringify(data)))
  }, [])

  
  const resetForm = useCallback(() => {
    setFormData({})
    setErrors({})
    setSubmittedData(null)
  }, [])


  const addField = useCallback(() => {
    const newField = {
      name: `field_${Date.now()}`,
      label: 'New Field',
      type: 'text',
      required: false,
      placeholder: 'Enter value'
    }

    setSchema(prev => {
      const updatedSchema = {
        ...prev,
        fields: [...prev.fields, newField]
      }
      setSchemaInput(JSON.stringify(updatedSchema, null, 2))
      return updatedSchema
    })
  }, [])

 
  const removeField = useCallback((index) => {
    setSchema(prev => {
      const fieldName = prev.fields[index]?.name
      const newFields = prev.fields.filter((_, i) => i !== index)
      const updatedSchema = {
        ...prev,
        fields: newFields
      }
      setSchemaInput(JSON.stringify(updatedSchema, null, 2))
      

      if (fieldName) {
        setFormData(prev => removeFieldFromData(prev, fieldName))
      }
      
      return updatedSchema
    })
  }, [])


  const getFieldValue = useCallback((field) => {
    if (field.fields) {
      return formData[field.name] || {}
    }
    return formData[field.name] ?? getDefaultFieldValue(field.type)
  }, [formData])

  return {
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
    removeField,
    getFieldValue
  }
}
