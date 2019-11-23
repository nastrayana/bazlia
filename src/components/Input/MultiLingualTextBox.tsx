import React, {ChangeEventHandler, HTMLAttributes, InputHTMLAttributes, useEffect, useMemo, useState} from 'react';
import PropTypes from 'prop-types';
import styles from './styles.module.scss';
import {Convert, LanguagesKey, MultiLingualText} from '../../api/datalist';
import {handleChange, handleEvent, LangFlags} from '../../api/utils';
import InputText from "./Text";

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

export interface MultiLingualTextProps extends MultiLingualInputHTMLAttributes<HTMLInputElement> {
  status?: 'success' | 'danger' | 'warning';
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
    value : val,
    textarea,
    ...rest
  } = props;
  const [value, setValue] = useState<MultiLingualText>(Convert.toMLText(props.value));
  const containerClassName = status ? [styles['input-container'], styles[status]].join(' ') : styles['input-container'];
  const [hasError, setHasError] = useState(false);

  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    setValue(props.value);
  }, [props.value]);

  return (
    <>
      <div className={'form-group row ' + (hasError === true ? ' has-error' : '')}>
        {label && <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>}
        {
          <div className={label ? 'col-sm-10' : 'col-sm-12'}>
            <div className="input-group m-b">
              <div className="input-group-prepend">
                <span className="input-group-addon">
                  <img src={LangFlags.fa} alt="" />
                </span>
              </div>
              {textarea ? (
                <textarea
                  className="form-control fa fa-globe"
                  placeholder={placeholder}
                  required={required}
                  value={value.fa}
                />
              ) : (
                <input
                  className="form-control"
                  placeholder={placeholder}
                  required={required}
                  value={value[LanguagesKey.fa]}
                  onChange={e => {
                    handleEvent(e,setValue,value,LanguagesKey.fa)
                    // setValue(Object.assign(value, { fa: e.target.value }));
                  }}
                  onBlur={e=>onChange && onChange(value)}
                  
                />
              )}
              <div className="input-group-append">
                <button className="btn btn-primary" onClick={e => setToggle(!toggle)}>
                  <i className="fa fa-globe mr-1"></i>
                  {/*Add*/}
                </button>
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
          <div className={label ? 'col-sm-10 offset-2' : 'col-sm-12'}>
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
                  value={value.en}
                />
              ) : (
                <input
                  className="form-control"
                  placeholder={placeholder}
                  required={required}
                  value={value[LanguagesKey.en]}
                  onChange={e => {
                    handleEvent(e,setValue,value,LanguagesKey.en)
                    // onChange && onChange(value);
                  }}
                  onBlur={e=>onChange && onChange(value)}
                  
                />
              )}
              <div className="input-group-append">
                <button className="btn btn-dark" onClick={e => setToggle(!toggle)}>
                  <i className="fa fa-globe mr-1"></i>
                  {/*Add*/}
                </button>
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
        {/*  <div className={label ? "col-sm-10 offset-2" : "col-sm-12"}>*/}
        {/*    <div className="input-group m-b">*/}
        {/*      <div className="input-group-prepend">*/}
        {/*        <span className="input-group-addon">*/}
        {/*          <img src="http://webapplayers.com/inspinia_admin-v2.9.2/img/flags/16/Iraq.png" alt="" />*/}
        {/*        </span>*/}
        {/*      </div>*/}
        {/*      {textarea ? (*/}
        {/*        <textarea*/}
        {/*          className="form-control fa fa-globe"*/}
        {/*          placeholder={placeholder}*/}
        {/*          required={required}*/}
        {/*          value={value.ar}*/}
        {/*        />*/}
        {/*      ) : (*/}
        {/*        <input*/}
        {/*          className="form-control"*/}
        {/*          placeholder={placeholder}*/}
        {/*          required={required}*/}
        {/*          value={value.ar}*/}
        {/*          onChange={e => {*/}
        {/*            // setValue(e.target.value);*/}
        {/*            onChange && onChange(value);*/}
        {/*          }}*/}
        {/*          */}
        {/*        />*/}
        {/*      )}*/}
        {/*      <div className="input-group-append">*/}
        {/*        <button className="btn btn-dark" onClick={e=>setToggle(!toggle)}>*/}
        {/*          <i className="fa fa-globe mr-1"></i>*/}
        {/*          /!*Add*!/*/}
        {/*        </button>*/}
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
        {/*  <div className={label ? "col-sm-10 offset-2" : "col-sm-12"}>*/}
        {/*    <div className="input-group m-b">*/}
        {/*      <div className="input-group-prepend">*/}
        {/*        <span className="input-group-addon">*/}
        {/*          <img src="http://webapplayers.com/inspinia_admin-v2.9.2/img/flags/16/Turkey.png" alt="" />*/}
        {/*        </span>*/}
        {/*      </div>*/}
        {/*      {textarea ? (*/}
        {/*        <textarea*/}
        {/*          className="form-control fa fa-globe"*/}
        {/*          placeholder={placeholder}*/}
        {/*          required={required}*/}
        {/*          value={value.tr}*/}
        {/*        />*/}
        {/*      ) : (*/}
        {/*        <input*/}
        {/*          className="form-control"*/}
        {/*          placeholder={placeholder}*/}
        {/*          required={required}*/}
        {/*          value={value.tr}*/}
        {/*          onChange={e => {*/}
        {/*            // setValue(e.target.value);*/}
        {/*            onChange && onChange(value);*/}
        {/*          }}*/}
        {/*          */}
        {/*        />*/}
        {/*      )}*/}
        {/*      <div className="input-group-append">*/}
        {/*        <button className="btn btn-dark" onClick={e=>setToggle(!toggle)}>*/}
        {/*          <i className="fa fa-globe mr-1"></i>*/}
        {/*          /!*Add*!/*/}
        {/*        </button>*/}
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
      {/*{toggle && <div className="hr-line-dashed"></div>}*/}
    </>
  );
};

MultiLingualTextBox.defaultProps = {
  defaultValue: '',
  textarea: false,
};

MultiLingualTextBox.propTypes = {
  defaultValue: PropTypes.string,
  textarea: PropTypes.bool,
  iconName: PropTypes.string,
  message: PropTypes.string,
  label: PropTypes.string,
  required: PropTypes.bool,
  example: PropTypes.string,
  language: PropTypes.string,
};

export default MultiLingualTextBox;
