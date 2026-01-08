import { EMAIL_REGEX } from '../constants/schema'

export const validateField = (field, value) => {
  if (field.required) {
    if (field.type === 'checkbox') {
      if (!value) {
        return `${field.label} is required`
      }
    } else if (!value || (typeof value === 'string' && value.trim() === '')) {
      return `${field.label} is required`
    }
  }

  if (field.type === 'email' && value && !EMAIL_REGEX.test(value)) {
    return 'Please enter a valid email address'
  }

  return null
}


export const validateForm = (fields, formData, path = '') => {
  const errors = {}

  const validateFields = (fieldList, data, currentPath = '') => {
    fieldList.forEach(field => {
      const fieldPath = currentPath ? `${currentPath}.${field.name}` : field.name
      const fieldValue = currentPath
        ? fieldPath.split('.').reduce((obj, key) => obj?.[key], data)
        : data[field.name]

   
      const error = validateField(field, fieldValue)
      if (error) {
        errors[fieldPath] = error
      }

 
      if (field.fields && Array.isArray(field.fields)) {
        const nestedData = fieldValue || {}
        validateFields(field.fields, nestedData, fieldPath)
      }
    })
  }

  validateFields(fields, formData, path)
  return errors
}

export const getDefaultFieldValue = (fieldType) => {
  if (fieldType === 'checkbox') {
    return false
  }
  if (fieldType === 'nested') {
    return {}
  }
  return ''
}
