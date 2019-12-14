import React, {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  useEffect,
  useState
} from "react";

import styles from "./styles.module.scss";

export interface InputSelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  options: any[];
  error?: string;
}

const InputSelect: React.FC<InputSelectProps> = props => {
  const {
    status,
    placeholder,
    iconName,
    onChange,
    message,
    label,
    required,
    example,
    error,
    defaultValue,
    ...rest
  } = props;
  const [value, setValue] = useState(props.value);
  const [options, setOptions] = useState(props.options);
  const containerClassName = status
    ? [styles["input-container"], styles[status]].join(" ")
    : styles["input-container"];
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // setOptions(options);
  }, []);
  return (
    <div
      className={"form-group row " + (hasError === true ? " has-error" : "")}
    >
      <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
      <div className="col-sm-10">
        <div className="input-group m-b">
          {options.length > 0 && (
            <select
              className="form-control m-b"
              onChange={e => {
                setValue(e.target.value);
                onChange && onChange(e);
              }}
              value={value}
              {...rest}
            >
              {options.map(item => (
                <option
                  key={item.key}
                  value={item.key}
                  selected={item.key == value}
                >
                  {item.value}
                </option>
              ))}
            </select>
          )}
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

InputSelect.defaultProps = {
  defaultValue: ""
};

export default InputSelect;
