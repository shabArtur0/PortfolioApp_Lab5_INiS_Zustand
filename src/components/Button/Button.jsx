import PropTypes from 'prop-types'
import styles from './Button.module.css'

function Button({ children, onClick, variant = 'primary', type = 'button', icon }) {
  const className = `${styles.button} ${styles[variant]}`

  return (
    <button type={type} className={className} onClick={onClick}>
      {children}
      {icon && <img src={icon} alt="" className={styles.icon} />}
    </button>
  )
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  variant: PropTypes.oneOf(['primary', 'secondary']),
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  icon: PropTypes.string,
}

export default Button