import React, {
  EventHandler,
  Fragment,
  SelectHTMLAttributes,
  useEffect,
  useState
} from "react";

import styles from "./styles.module.scss";
import Switch from "react-switchery";
import InputHTMLAttributes, {
  RadioInputHTMLAttributes
} from "./InputHTMLAttributes";
import { Spinner } from "../Common/Spinner";
import BrandItemComponent from "../Pim/BrandItemComponent";

export interface BooleanInputProps
  extends RadioInputHTMLAttributes<HTMLInputElement> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  values?: any[];
  error?: string;
  value: boolean | string;
  trueValue: string | boolean;
  falseValue: string | boolean;
}

const BooleanInput: React.FC<BooleanInputProps> = props => {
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
    trueValue,
    falseValue,
    ...rest
  } = props;
  const [value, setValue] = useState<boolean>(props.value === trueValue);
  const [disabled, setDisabled] = useState<boolean>(true);
  const [values, setValues] = useState(
    typeof props.values !== "undefined" ? props.values : [false, true]
  );
  const containerClassName = status
    ? [styles["input-container"], styles[status]].join(" ")
    : styles["input-container"];
  const [hasError, setHasError] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
  };

  useEffect(() => {
    // const interval = setInterval(() => {
    setValue(props.value === trueValue);
    setDisabled(false);
    // }, 1000);
    // return () => clearInterval(interval);
  }, [props.value, trueValue]);
  return (
    <div
      className={"form-group row " + (hasError === true ? " has-error" : "")}
    >
      <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
      <div className="col-sm-10">
        <div className="input-group">
          {/*<Spinner loaded={!disabled}>*/}
          <input
            type="checkbox"
            onChange={e => {
              onChange(e.target.checked ? trueValue : falseValue);
              setValue(e.target.checked);
            }}
            checked={value && !disabled}
          />
          {/*<Switch*/}
          {/*    onChange={e => {*/}
          {/*      if(!disabled){*/}
          {/*        onChange(e ? trueValue : falseValue);*/}
          {/*        setValue(e);*/}
          {/*      }*/}
          {/*    }}*/}
          {/*    options={{*/}
          {/*      // color: '#f8ac59',*/}
          {/*      // color: '#ED5565',*/}
          {/*      color: '#1AB394',*/}
          {/*      size: 'small'*/}
          {/*    }}*/}
          {/*    checked={value && !disabled }*/}

          {/*/>*/}
          {/*</Spinner>*/}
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

BooleanInput.defaultProps = {
  defaultValue: false,
  trueValue: true,
  falseValue: false
};

export default BooleanInput;
