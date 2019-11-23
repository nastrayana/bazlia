import React, {useEffect, useState} from 'react';
import {Convert, getDefaultLanguage, LanguagesKey, MultiLingualArray, MultiLingualText} from "../../../api/datalist";
import {SelectHTMLAttributes} from "../InputHTMLAttributes";
import RelationSelect, {RelationSelectProps} from "./RelationSelect";
import {price, Price} from "../../../api/product";
import {handleChange, handleEvent} from "../../../api/utils";
import ProductAttributesComponent from "../../Pim/ProductAttributesComponent";

export interface PriceProps extends SelectHTMLAttributes<HTMLSelectElement> {
  status?: 'success' | 'danger' | 'warning';
  value: Price;
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  error?: string;
  onChange: {(item:Price):void};
}

const PriceElement: React.FC<PriceProps> = props => {
  const { status, placeholder, iconName, onChange, message, label, required, example, multiple, error, ...rest } = props;
  const [value, setValue] = useState<Price>(price(props.value));
  // useEffect(() => {
  //   setValue(price(props.value));
  // }, [props.value]);


  const onChangeHandler = function (val:number|string) {

    if(Number(val) > 0){

      handleChange(Number(val), setValue, value, 'original')
      onChange && onChange(value);
    }
  }
  return (

      <input
          className="form-control"
          placeholder={placeholder}
          required={required}
          value={value.original}
          onChange={e=>onChangeHandler(e.target.value)}
      />
  );
};

PriceElement.defaultProps = {
  defaultValue: '',
};

export default PriceElement;



export interface PriceInputProps<T extends any = {}> extends PriceProps {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  onChange: {(item:Price):void}
  value: Price;
}
export const PriceInput: React.FC<PriceInputProps> = props => {

  const { defaultValue, status, placeholder, iconName, message, label, required, example, onChange, ...rest } = props;
  const [hasError, setHasError] = useState(false);
  const [item, setItem] = useState<Price>(price(props.value));
  useEffect(() => {
    setItem(price(props.value));
  }, [props.value]);
  return (
      <div className={'form-group row ' + (hasError === true ? ' has-error' : '')}>
        <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
        <div className="col-sm-10">
          <div className="input-group m-b">
            <PriceElement {...rest}
              value={item}
              onChange={e=>{
                setItem(price(e));
              onChange(e);
            }} />
          </div>
          {example && <span className="form-text">{example}</span>}
          {hasError && (
              <span className="form-text">
            <span className="text-danger">{message}</span>
          </span>
          )}
        </div>
      </div>
  )
}
