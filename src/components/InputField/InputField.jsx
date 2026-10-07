import { useState } from 'react'
import PropTypes from 'prop-types'
import styles from './InputField.module.css'

function InputField({ placeholder = 'Введите текст...', onChange }) {
  const [value, setValue] = useState('')

  const handleChange = (event) => {
    setValue(event.target.value)
    if (onChange) onChange(event.target.value)
  }

  return (
    <input
      type="text"
      className={styles.input}
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
    />
  )
}

InputField.propTypes = {
  placeholder: PropTypes.string,
  onChange: PropTypes.func,
}

export default InputField