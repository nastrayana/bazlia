import React, { InputHTMLAttributes, useEffect, useState } from 'react';

import styles from './styles.module.scss';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
}

const InputText: React.FC<InputProps> = props => {
  const { defaultValue, status, placeholder, iconName, onChange, message, label, required, example, ...rest } = props;
  const [value, setValue] = useState(defaultValue);
  const containerClassName = status ? [styles['input-container'], styles[status]].join(' ') : styles['input-container'];
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setValue(props.value as string);
  }, [props.value]);
  return (
    <div className={'form-group row ' + (hasError === true ? ' has-error' : '')}>
      <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
      <div className="col-sm-10">
        <div className="input-group m-b">
          <input
            className="form-control"
            placeholder={placeholder}
            required={required}
            value={value}
            onChange={e => {
              setValue(e.target.value);
              onChange && onChange(e);
            }}
            {...rest}
          />
        </div>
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

InputText.defaultProps = {
  defaultValue: '',
};

export default InputText;
