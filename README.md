# Dynamic Form Generator

A powerful, flexible React application that generates fully functional forms dynamically from JSON schemas. Build and customize forms on the fly with real-time validation and live data preview.

## Features

- 🎨 **Dynamic Form Generation** - Create forms from JSON schemas
- 📝 **Multiple Field Types** - Support for text, email, number, textarea, select, checkbox, and nested fields
- ✅ **Real-time Validation** - Built-in form validation with error messages
- 🎯 **Schema Editor** - Edit JSON schema directly in the UI
- ➕ **Add/Remove Fields** - Dynamically add or remove form fields
- 📊 **Live Data Preview** - See form data update in real-time
- 🎨 **Modern UI** - Beautiful dark theme with Tailwind CSS
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Styling framework
- **ESLint** - Code linting

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd form
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Usage

### Basic Form Schema

The form accepts a JSON schema with the following structure:

```json
{
  "fields": [
    {
      "name": "fieldName",
      "label": "Field Label",
      "type": "text|email|number|textarea|select|checkbox|nested",
      "required": true|false,
      "placeholder": "Placeholder text",
      "options": ["option1", "option2"] // for select fields
    }
  ]
}
```

### Supported Field Types

1. **text** - Text input field
2. **email** - Email input with validation
3. **number** - Number input field
4. **textarea** - Multi-line text input
5. **select** - Dropdown select (requires `options` array)
6. **checkbox** - Checkbox input
7. **nested** - Nested form fields (supports `fields` array)

### Example Schema

```json
{
  "fields": [
    {
      "name": "firstName",
      "label": "First Name",
      "type": "text",
      "required": true,
      "placeholder": "Enter your first name"
    },
    {
      "name": "email",
      "label": "Email",
      "type": "email",
      "required": true,
      "placeholder": "Enter your email"
    },
    {
      "name": "country",
      "label": "Country",
      "type": "select",
      "required": true,
      "options": ["USA", "Canada", "UK", "Australia"]
    },
    {
      "name": "subscribe",
      "label": "Subscribe to newsletter",
      "type": "checkbox",
      "required": false
    }
  ]
}
```

## Features in Detail

### Schema Editor
- Toggle the schema editor to view and edit the JSON schema
- Make changes and click "Apply Schema" to update the form
- Invalid JSON will show an error alert

### Dynamic Field Management
- Click "+ Add Field" to add a new field to the form
- Click the "×" button on any field to remove it
- Fields are automatically removed from form data when deleted

### Form Validation
- Required fields are marked with a red asterisk (*)
- Email fields are validated for proper email format
- Error messages appear below invalid fields
- Errors clear automatically when the user starts typing

### Live Data Preview
- View form data in real-time as you type
- See submitted data after successful form submission
- Data is displayed in formatted JSON

## Project Structure

```
form/
├── src/
│   ├── components/
│   │   └── DynamicForm.jsx    # Main form component with all logic
│   ├── App.jsx                 # Root component
│   ├── App.css                 # App styles
│   ├── index.css               # Global styles
│   └── main.jsx                # Entry point
├── public/                     # Static assets
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## Customization

### Styling
The project uses Tailwind CSS for styling. You can customize the appearance by:
- Modifying Tailwind classes in the component files
- Updating the color scheme in `tailwind.config.js` (if needed)
- Adding custom CSS in `App.css` or `index.css`

### Adding New Field Types
To add a new field type:
1. Open `src/components/DynamicForm.jsx`
2. Find the `renderField` function in the `DynamicFormField` component
3. Add a new case in the switch statement
4. Implement the field rendering logic

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.
