/**
 * Reusable Button component
 * @param {Object} props
 * @param {React.ReactNode} props.children - Button content
 * @param {string} props.variant - Button variant (primary, secondary, success, danger)
 * @param {string} props.size - Button size (sm, md, lg)
 * @param {Function} props.onClick - Click handler
 * @param {string} props.type - Button type (button, submit, reset)
 * @param {boolean} props.disabled - Disabled state
 * @param {string} props.className - Additional CSS classes
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) {
  const baseClasses = 'inline-flex items-center justify-center rounded-lg font-medium shadow-sm focus-visible:outline-none focus-visible:ring-2 transition-colors'
  
  const variantClasses = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:ring-indigo-500',
    secondary: 'border border-slate-700 bg-slate-900/60 text-slate-100 hover:bg-slate-800/70 focus-visible:ring-slate-500',
    success: 'bg-emerald-600 text-white hover:bg-emerald-500 focus-visible:ring-emerald-500',
    danger: 'bg-red-600 text-white hover:bg-red-500 focus-visible:ring-red-500'
  }
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  }

  const disabledClasses = disabled
    ? 'opacity-50 cursor-not-allowed'
    : ''

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
