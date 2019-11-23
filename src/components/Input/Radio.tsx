import React, { useEffect, useState } from 'react';

import styles from './styles.module.scss';
import InputHTMLAttributes, { RadioInputHTMLAttributes } from './InputHTMLAttributes';

export interface InputRadioAttributes extends InputHTMLAttributes<HTMLInputElement> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  values: any[];
  error?: string;
}

const InputRadio: React.FC<InputRadioAttributes> = props => {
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
    setValues(props.values);
    if (props.values.length > 0) {
      const key: string = props.values[0]['key'];
      setValue(key);
      onChange && onChange(key);
    }
  }, [props.values]);
  useEffect(() => {}, [props.value]);
  return (
    <div className={'form-group row ' + (hasError === true ? ' has-error' : '')}>
      <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
      <div className="col-sm-10">
        {value.length > 0 &&
          values.map(item => (
            <div className="input-group m-b" key={item.key}>
              <input
                type="radio"
                className="mr-1"
                placeholder={placeholder}
                value={item.key}
                onChange={e => {
                  setValue(e.target.value);
                  onChange && onChange(item.key);
                }}
                checked={value === item.key}
                {...rest}
              />
              {item.value}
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

InputRadio.defaultProps = {
  defaultValue: '',
};

export default InputRadio;
