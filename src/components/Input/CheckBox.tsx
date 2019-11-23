import React, { InputHTMLAttributes, SelectHTMLAttributes, useEffect, useState } from 'react';

import styles from './styles.module.scss';

export interface InputCheckBoxProps extends InputHTMLAttributes<HTMLInputElement> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  values: any[];
  defaultValue: string;
  error?: string;
}

const InputCheckBox: React.FC<InputCheckBoxProps> = props => {
  const {
    defaultValue,
    status,
    placeholder,
    iconName,
    onChange,
    message,
    label,
    required,
    example,
    error,
    ...rest
  } = props;
  const [value, setValue] = useState(defaultValue);
  const [values, setValues] = useState(props.values);
  const containerClassName = status ? [styles['input-container'], styles[status]].join(' ') : styles['input-container'];
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // setValues(values);
  }, []);
  return (
    <div className={'form-group row ' + (hasError === true ? ' has-error' : '')}>
      <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
      <div className="col-sm-10">
        {values.map(item => (
          <div className="input-group" key={item.key}>
            <input
              type="checkbox"
              className="m-b"
              placeholder={placeholder}
              required={required}
              onChange={e => {
                setValue(e.target.value);
                onChange && onChange(e);
              }}
              value={item.key}
              checked={value === item.key}
              {...rest}
            />
            <span className="p-0 ml-1">{item.value}</span>
          </div>
        ))}
        {example && <span className="form-text">{example}</span>}
        {hasError && (
          <span className="form-text">
            <span className="text-danger">{message}</span>
          </span>
        )}
      </div>
    </div>
  );
};

InputCheckBox.defaultProps = {
  defaultValue: '',
};

export default InputCheckBox;
