import React, {
  ChangeEventHandler,
  HTMLAttributes,
  InputHTMLAttributes,
  useEffect,
  useMemo,
  useState
} from "react";
import PropTypes from "prop-types";
// import styles from './styles.module.scss';
import {
  ActiveLanguagesKey,
  Convert,
  LanguagesKey,
  MultiLingualText
} from "../../../api/datalist";
import { handleChange, LangFlags } from "../../../api/utils";
import SingleLangTextBox from "./SingleLangTextBox";

interface MultiLingualInputHTMLAttributes<T> extends HTMLAttributes<T> {
  accept?: string;
  alt?: string;
  autoComplete?: string;
  autoFocus?: boolean;
  capture?: boolean | string; // https://www.w3.org/TR/html-media-capture/#the-capture-attribute
  checked?: boolean;
  crossOrigin?: string;
  disabled?: boolean;
  form?: string;
  formAction?: string;
  formEncType?: string;
  formMethod?: string;
  formNoValidate?: boolean;
  formTarget?: string;
  height?: number | string;
  list?: string;
  max?: number | string;
  maxLength?: number;
  min?: number | string;
  minLength?: number;
  multiple?: boolean;
  name?: string;
  pattern?: string;
  placeholder?: string;
  readOnly?: boolean;
  required?: boolean;
  size?: number;
  src?: string;
  step?: number | string;
  type?: string;
  width?: number | string;
  value: MultiLingualText;

  // onChange?: ChangeEventHandler<T>;
  onChange: any;
}

export interface MultiLingualTextProps
  extends MultiLingualInputHTMLAttributes<HTMLInputElement> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  language?: string;
  textarea?: boolean;
  onChange: { (v: MultiLingualText): void };
}

const MultiLingualTextBox: React.FC<MultiLingualTextProps> = props => {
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
    value,
    textarea,
    ...rest
  } = props;
  const [values, setValues] = useState(Convert.toMLText(value));
  const [hasError, setHasError] = useState(false);

  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    setValues(props.value);
  }, [props.value]);

  return (
    <>
      <div className={"row " + (hasError === true ? " has-error" : "")}>
        {ActiveLanguagesKey.map(lang => (
          <div className="col-12 mb-1 mt-1">
            <SingleLangTextBox
              language={lang}
              value={values[lang]}
              onChange={e => {}}
              onToggle={e => {}}
            />
          </div>
        ))}
      </div>
    </>
  );
};

MultiLingualTextBox.defaultProps = {
  defaultValue: "",
  textarea: false
};

MultiLingualTextBox.propTypes = {
  defaultValue: PropTypes.string,
  textarea: PropTypes.bool,
  iconName: PropTypes.string,
  message: PropTypes.string,
  label: PropTypes.string,
  required: PropTypes.bool,
  example: PropTypes.string,
  language: PropTypes.string
};

export default MultiLingualTextBox;
