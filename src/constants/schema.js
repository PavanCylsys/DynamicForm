
export const defaultSchema = {
  fields: [
    {
      name: 'firstName',
      label: 'First Name',
      type: 'text',
      required: true,
      placeholder: 'Enter your first name'
    },
    {
      name: 'lastName',
      label: 'Last Name',
      type: 'text',
      required: true,
      placeholder: 'Enter your last name'
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      required: true,
      placeholder: 'Enter your email'
    },
    {
      name: 'age',
      label: 'Age',
      type: 'number',
      required: false,
      placeholder: 'Enter your age'
    },
    {
      name: 'country',
      label: 'Country',
      type: 'select',
      required: true,
      options: ['USA', 'Canada', 'UK', 'Australia', 'Germany', 'France']
    },
    {
      name: 'subscribe',
      label: 'Subscribe to newsletter',
      type: 'checkbox',
      required: false
    },
    {
      name: 'bio',
      label: 'Biography',
      type: 'textarea',
      required: false,
      placeholder: 'Tell us about yourself'
    }
  ]
}


export const FIELD_TYPES = {
  TEXT: 'text',
  EMAIL: 'email',
  NUMBER: 'number',
  TEXTAREA: 'textarea',
  SELECT: 'select',
  CHECKBOX: 'checkbox',
  NESTED: 'nested'
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
