import React, {
  ChangeEventHandler,
  EventHandler,
  HTMLAttributes,
  InputHTMLAttributes,
  MouseEventHandler,
  useState
} from "react";
import PropTypes, { func } from "prop-types";
import styles from "./styles.module.scss";
import { LangFlags } from "../../api/utils";
import { getDefaultLanguage, LanguagesKey } from "../../api/datalist";

// export interface Languages{
//     fa:{
//         icon
//     }
// }
export interface MultiLingualObject {
  fa?: any;
  ar?: any;
  en?: any;
  tr?: any;
}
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
  value: MultiLingualObject;
  deleted: boolean;

  onChange?: any;
}

export interface MultiLingualOptionProps
  extends MultiLingualInputHTMLAttributes<HTMLInputElement> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  language?: string;
  textarea?: boolean;
  onDelete: MouseEventHandler<HTMLButtonElement>;
  onRecover: MouseEventHandler<HTMLButtonElement>;
  onChange: { (v: MultiLingualObject): void };
  value: MultiLingualObject;
}

const MultiLingualOption: React.FC<MultiLingualOptionProps> = props => {
  const {
    defaultValue,
    status,
    placeholder,
    iconName,
    onChange,
    message,
    label,
    required,
    onRecover,
    onDelete,
    example,
    value,
    deleted,
    textarea,
    ...rest
  } = props;

  const [values, setValues] = useState(
    convertToMultiLingualObject(props.value)
  );

  function convertToMultiLingualObject(
    v: string | object | MultiLingualObject
  ): MultiLingualObject {
    let ml_value: MultiLingualObject = {};
    if (typeof v === "string") {
      ml_value.fa = v;
    } else if (typeof v === "object") {
      ml_value = v;
    } else {
      ml_value = v;
    }

    console.log(typeof v);

    return ml_value;
  }
  const containerClassName = status
    ? [styles["input-container"], styles[status]].join(" ")
    : styles["input-container"];
  const [hasError, setHasError] = useState(false);

  const [toggle, setToggle] = useState(false);
  return (
    <>
      {/*{toggle &&*/}
      {/*<div className="hr-line-dashed"></div>*/}
      {/*}*/}
      <div
        className={"form-group row " + (hasError === true ? " has-error" : "")}
      >
        {label && (
          <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
        )}

        {
          <div className={label ? "col-sm-10" : "col-sm-12"}>
            <div className="input-group m-b">
              <div className="input-group-prepend">
                <span
                  className={"input-group-addon " + (deleted ? "bg-muted" : "")}
                >
                  <img src={LangFlags.fa} alt="" />
                </span>
              </div>
              {textarea ? (
                <textarea
                  className="form-control fa fa-globe"
                  placeholder={placeholder}
                  required={required}
                  value={values[getDefaultLanguage()]}
                />
              ) : (
                <input
                  className={
                    "form-control " + (deleted ? "todo-completed" : "")
                  }
                  placeholder={placeholder}
                  required={required}
                  value={values[getDefaultLanguage()]}
                  onChange={e => {
                    setValues({ ...values, fa: e.target.value });
                    onChange && onChange({ ...values, fa: e.target.value });
                  }}
                  disabled={deleted}
                  {...rest}
                />
              )}
              <div className="input-group-append">
                {!deleted && (
                  <button
                    className="btn btn-primary"
                    onClick={e => setToggle(!toggle)}
                  >
                    <i className="fa fa-globe mr-1"></i>
                    {/*Add*/}
                  </button>
                )}
                {!deleted && (
                  <button
                    className="btn btn-danger btn-mini"
                    type="button"
                    onClick={e => {
                      onDelete(e);
                      setToggle(false);
                    }}
                  >
                    <i className="fa fa-trash"></i>
                  </button>
                )}
                {deleted && (
                  <button
                    className="btn btn-primary btn-mini"
                    type="button"
                    onClick={onRecover}
                  >
                    <i className="fa fa-repeat"></i>
                  </button>
                )}
              </div>
            </div>
            {example && <span className="form-text">{example}</span>}
            {hasError && (
              <span className="form-text">
                <span className="text-danger">{message}</span>
              </span>
            )}
          </div>
        }
        {toggle && (
          <div className={label ? "col-sm-10 offset-2" : "col-sm-12"}>
            <div className="input-group m-b">
              <div className="input-group-prepend">
                <span className="input-group-addon">
                  <img src={LangFlags.en} alt="" />
                </span>
              </div>
              {textarea ? (
                <textarea
                  className="form-control fa fa-globe"
                  placeholder={placeholder}
                  required={required}
                  value={values[LanguagesKey.en]}
                />
              ) : (
                <input
                  className="form-control"
                  placeholder={placeholder}
                  required={required}
                  value={values[LanguagesKey.en]}
                  onChange={e => {
                    setValues({ ...values, en: e.target.value });
                    onChange && onChange({ ...values, en: e.target.value });
                  }}
                  {...rest}
                />
              )}
              <div className="input-group-append">
                <button
                  className="btn btn-secondary"
                  onClick={e => setToggle(!toggle)}
                >
                  <i className="fa fa-globe mr-1"></i>
                  {/*Add*/}
                </button>
                {!deleted && (
                  <button
                    className="btn btn-secondary btn-mini"
                    type="button"
                    onClick={e => {
                      onDelete(e);
                      setToggle(false);
                    }}
                  >
                    <i className="fa fa-trash"></i>
                  </button>
                )}
              </div>
            </div>
            {example && <span className="form-text">{example}</span>}
            {hasError && (
              <span className="form-text">
                <span className="text-danger">{message}</span>
              </span>
            )}
          </div>
        )}
        {/*{toggle && (*/}
        {/*  <div className={label ? 'col-sm-10 offset-2' : 'col-sm-12'}>*/}
        {/*    <div className="input-group m-b">*/}
        {/*      <div className="input-group-prepend">*/}
        {/*        <span className="input-group-addon">*/}
        {/*          <img src={LangFlags.ar} alt="" />*/}
        {/*        </span>*/}
        {/*      </div>*/}
        {/*      {textarea ? (*/}
        {/*        <textarea*/}
        {/*          className="form-control fa fa-globe"*/}
        {/*          placeholder={placeholder}*/}
        {/*          required={required}*/}
        {/*          value={values.ar}*/}
        {/*        />*/}
        {/*      ) : (*/}
        {/*        <input*/}
        {/*          className="form-control"*/}
        {/*          placeholder={placeholder}*/}
        {/*          required={required}*/}
        {/*          value={values.ar}*/}
        {/*          onChange={e => {*/}
        {/*            onChange && onChange({ ...values, ar: e.target.value });*/}
        {/*          }}*/}
        {/*          {...rest}*/}
        {/*        />*/}
        {/*      )}*/}
        {/*      <div className="input-group-append">*/}
        {/*        <button className="btn btn-secondary" onClick={e => setToggle(!toggle)}>*/}
        {/*          <i className="fa fa-globe mr-1"></i>*/}
        {/*          /!*Add*!/*/}
        {/*        </button>*/}
        {/*        {!deleted && (*/}
        {/*          <button*/}
        {/*            className="btn btn-secondary btn-mini"*/}
        {/*            type="button"*/}
        {/*            onClick={e => {*/}
        {/*              onDelete(e);*/}
        {/*              setToggle(false);*/}
        {/*            }}*/}
        {/*          >*/}
        {/*            <i className="fa fa-trash"></i>*/}
        {/*          </button>*/}
        {/*        )}*/}
        {/*      </div>*/}
        {/*    </div>*/}
        {/*    {example && <span className="form-text">{example}</span>}*/}
        {/*    {hasError && (*/}
        {/*      <span className="form-text">*/}
        {/*        <span className="text-danger">{message}</span>*/}
        {/*      </span>*/}
        {/*    )}*/}
        {/*  </div>*/}
        {/*)}*/}
        {/*{toggle && (*/}
        {/*  <div className={label ? 'col-sm-10 offset-2' : 'col-sm-12'}>*/}
        {/*    <div className="input-group m-b">*/}
        {/*      <div className="input-group-prepend">*/}
        {/*        <span className="input-group-addon">*/}
        {/*          <img src={LangFlags.tr} alt="" />*/}
        {/*        </span>*/}
        {/*      </div>*/}
        {/*      {textarea ? (*/}
        {/*        <textarea*/}
        {/*          className="form-control fa fa-globe"*/}
        {/*          placeholder={placeholder}*/}
        {/*          required={required}*/}
        {/*          value={values.tr}*/}
        {/*        />*/}
        {/*      ) : (*/}
        {/*        <input*/}
        {/*          className="form-control"*/}
        {/*          placeholder={placeholder}*/}
        {/*          required={required}*/}
        {/*          value={values.tr}*/}
        {/*          onChange={e => {*/}
        {/*            onChange && onChange({ ...values, tr: e.target.value });*/}
        {/*          }}*/}
        {/*          {...rest}*/}
        {/*        />*/}
        {/*      )}*/}
        {/*      <div className="input-group-append">*/}
        {/*        <button className="btn btn-secondary" onClick={e => setToggle(!toggle)}>*/}
        {/*          <i className="fa fa-globe mr-1"></i>*/}
        {/*          /!*Add*!/*/}
        {/*        </button>*/}
        {/*        {!deleted && (*/}
        {/*          <button*/}
        {/*            className="btn btn-secondary btn-mini"*/}
        {/*            type="button"*/}
        {/*            onClick={e => {*/}
        {/*              onDelete(e);*/}
        {/*              setToggle(false);*/}
        {/*            }}*/}
        {/*          >*/}
        {/*            <i className="fa fa-trash"></i>*/}
        {/*          </button>*/}
        {/*        )}*/}
        {/*      </div>*/}
        {/*    </div>*/}
        {/*    {example && <span className="form-text">{example}</span>}*/}
        {/*    {hasError && (*/}
        {/*      <span className="form-text">*/}
        {/*        <span className="text-danger">{message}</span>*/}
        {/*      </span>*/}
        {/*    )}*/}
        {/*  </div>*/}
        {/*)}*/}
      </div>
      {toggle && <div className="hr-line-dashed"></div>}
    </>
  );
};

MultiLingualOption.defaultProps = {
  defaultValue: "",
  textarea: false
};

MultiLingualOption.propTypes = {
  defaultValue: PropTypes.string,
  textarea: PropTypes.bool,
  iconName: PropTypes.string,
  message: PropTypes.string,
  label: PropTypes.string,
  required: PropTypes.bool,
  example: PropTypes.string,
  language: PropTypes.string
};

export default MultiLingualOption;
