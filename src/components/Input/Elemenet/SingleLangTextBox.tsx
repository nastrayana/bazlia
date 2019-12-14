import React, { ChangeEventHandler, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import styles from "./styles.module.scss";
import {
  getDefaultLanguage,
  LanguagesKey,
  MultiLingualText
} from "../../../api/datalist";
import { handleChange, handleEvent, LangFlags } from "../../../api/utils";
import InputHTMLAttributes from "../InputHTMLAttributes";

export interface SingleLangTextBoxProps
  extends InputHTMLAttributes<HTMLInputElement> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  textarea?: boolean;
  onChange: { (v: string): void };
  onToggle: { (v: boolean): void };

  language: LanguagesKey;
  value: string;
}

const SingleLangTextBox: React.FC<SingleLangTextBoxProps> = props => {
  const {
    defaultValue,
    status,
    placeholder,
    iconName,
    onChange,
    onToggle,
    message,
    label,
    required,
    example,
    textarea,
    language,
    ...rest
  } = props;

  const [value, setValue] = useState<string>(props.value);
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    setValue(props.value);
  }, [props.value]);

  return (
    <>
      <div className="input-group">
        <div className="input-group-prepend">
          <span className="input-group-addon">
            <img src={LangFlags[language]} alt="" />
          </span>
        </div>
        {textarea ? (
          <textarea
            className="form-control fa fa-globe"
            placeholder={placeholder}
            required={required}
            value={value}
          />
        ) : (
          <input
            className="form-control"
            placeholder={placeholder}
            required={required}
            value={value}
            onChange={e => {
              setValue(e.target.value);
              // setValue(Object.assign(value, { fa: e.target.value }));
              onChange && onChange(value);
            }}
            {...rest}
          />
        )}
        <div className="input-group-append">
          <button
            className={
              "btn " +
              (getDefaultLanguage() === language ? "btn-primary" : "btn-dark")
            }
            onClick={e => {
              setToggle(!toggle);
              onToggle(toggle);
            }}
          >
            <i className="fa fa-globe mr-1" />
          </button>
        </div>
      </div>
    </>
  );
};

export default SingleLangTextBox;
