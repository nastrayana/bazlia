import React, { InputHTMLAttributes, useState } from 'react';

import styles from './styles.module.scss';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
}

const Input: React.FC<InputProps> = props => {
  const { defaultValue, status, placeholder, iconName, onChange, message, ...rest } = props;
  const [value, setValue] = useState(defaultValue);
  const containerClassName = status ? [styles['input-container'], styles[status]].join(' ') : styles['input-container'];

  return (
    <div className={containerClassName}>
      {iconName && (
        <div className={styles.icon}>
          <img src={iconName} alt="" />
        </div>
      )}
      <input
        {...rest}
        className={styles.input}
        placeholder={placeholder}
        value={value}
        onChange={e => {
          setValue(e.target.value);
          onChange && onChange(e);
        }}
      />
      <div className={styles['shadow-placeholder']}>{placeholder}</div>
      {message && <div className={styles.message}>{message}</div>}
    </div>
  );
};

Input.defaultProps = {
  defaultValue: '',
};

export default Input;
