import { Link } from 'react-router-dom'
import './Button.css'

function Button({ 
  children, 
  to, 
  onClick, 
  type = 'button', 
  variant = 'primary',
  className = '' 
}) {
  const baseClass = `btn btn-${variant} ${className}`.trim()
  
  if (to) {
    return (
      <Link to={to} className={baseClass}>
        {children}
      </Link>
    )
  }
  
  return (
    <button type={type} onClick={onClick} className={baseClass}>
      {children}
    </button>
  )
}

export default Button
