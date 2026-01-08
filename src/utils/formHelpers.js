/**
 * Updates nested form data at a given path
 * @param {Object} formData - Current form data
 * @param {string} path - Dot-separated path to the field
 * @param {*} value - Value to set
 * @returns {Object} - New form data object
 */
export const updateNestedField = (formData, path, value) => {
  const keys = path.split('.').filter(k => k)
  const newData = { ...formData }
  let current = newData

  // Navigate to the parent object
  for (let i = 0; i < keys.length - 1; i++) {
    if (!current[keys[i]]) {
      current[keys[i]] = {}
    }
    current = current[keys[i]]
  }

  // Set the value
  current[keys[keys.length - 1]] = value
  return newData
}

/**
 * Gets a value from nested form data at a given path
 * @param {Object} formData - Form data object
 * @param {string} path - Dot-separated path to the field
 * @returns {*} - Value at the path or undefined
 */
export const getNestedValue = (formData, path) => {
  return path.split('.').reduce((obj, key) => obj?.[key], formData)
}

/**
 * Removes a field from form data (handles nested paths)
 * @param {Object} formData - Current form data
 * @param {string} path - Dot-separated path to the field
 * @returns {Object} - New form data object without the field
 */
export const removeFieldFromData = (formData, path) => {
  const keys = path.split('.').filter(k => k)
  if (keys.length === 1) {
    const newData = { ...formData }
    delete newData[keys[0]]
    return newData
  }

  // For nested paths, we need to reconstruct the object
  const newData = { ...formData }
  let current = newData

  for (let i = 0; i < keys.length - 1; i++) {
    if (!current[keys[i]]) return newData
    current[keys[i]] = { ...current[keys[i]] }
    current = current[keys[i]]
  }

  delete current[keys[keys.length - 1]]
  return newData
}
