import React, { useEffect, useState } from "react";
import {
  Convert,
  getDefaultLanguage,
  LanguagesKey,
  MultiLingualArray,
  MultiLingualText
} from "../../../api/datalist";
import {
  RelationInputHTMLAttributes,
  SelectHTMLAttributes
} from "../InputHTMLAttributes";
import { Data } from "../../../api/Lib/Item";
import FormValue from "../../Common/Form/Generator/FormValue";
import { handleChange } from "../../../api/utils";

export interface RelationSelectProps<T extends any = {}>
  extends SelectHTMLAttributes<HTMLSelectElement> {
  status?: "success" | "danger" | "warning";
  value: string;
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  options: T[];
  optionKey: keyof T | string;
  optionValue: keyof T | string;
  error?: string;
  multiple: boolean;
}

const RelationSelect: React.FC<RelationSelectProps> = props => {
  const {
    status,
    placeholder,
    iconName,
    onChange,
    message,
    label,
    required,
    example,
    multiple,
    error,
    ...rest
  } = props;
  const [value, setValue] = useState(Convert.toString(props.value));
  const [options, setOptions] = useState(props.options);

  const [optionKey, setOptionKey] = useState(props.optionKey);
  const [optionValue, setOptionValue] = useState(props.optionValue);
  useEffect(() => {
    setOptions(props.options);
  }, [props.options]);

  return (
    <>
      <select
        className="form-control m-b"
        onChange={e => {
          setValue(e.target.value);
          onChange && onChange(options[Number(e.target.value)]);
        }}
        value={Convert.toString(value)}
        multiple={multiple}
      >
        {options.map((item: any, index) => (
          <option key={index} value={index} selected={item[optionKey] == value}>
            {item[optionValue]}
          </option>
        ))}
      </select>
    </>
  );
};

RelationSelect.defaultProps = {
  defaultValue: ""
};

export default RelationSelect;

export interface RelationSelectInputProps<T extends any = {}>
  extends RelationSelectProps<T> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  onChange: { (item: T | any): void };
}
export const RelationSelectInput: React.FC<
  RelationSelectInputProps
> = props => {
  const {
    defaultValue,
    status,
    placeholder,
    iconName,
    message,
    label,
    required,
    example,
    ...rest
  } = props;
  const [hasError, setHasError] = useState(false);
  return (
    <div
      className={"form-group row " + (hasError === true ? " has-error" : "")}
    >
      <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
      <div className="col-sm-10">
        <div className="input-group m-b">
          <RelationSelect {...rest} />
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
