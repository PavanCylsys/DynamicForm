import { useCallback } from 'react'
import { validateForm } from '../utils/validation'



export const useFormValidation = (schema, formData) => {
  const validate = useCallback(() => {
    if (!schema?.fields || !Array.isArray(schema.fields)) {
      return { isValid: false, errors: {} }
    }

    const errors = validateForm(schema.fields, formData)
    const isValid = Object.keys(errors).length === 0

    return { isValid, errors }
  }, [schema, formData])

  return { validate }
}
