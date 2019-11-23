import React, { BaseSyntheticEvent, HTMLAttributes, useEffect, useState } from 'react';
import InputSelect from './Select';
import InputText from './Text';
import {AttributeObject, AttributeType} from '../../api/attribute';
import MultiLingualAttributeOptions from './MultiLingualAttributeOptions';
import { Convert, MultiLingualArray, MultiLingualText } from '../../api/datalist';
import MultiLingualOption from './MultiLingualOption';
import { handleChange, handleEvent } from '../../api/utils';

export interface RemovableKeyValue {
  key: string;
  value: string | boolean;
  deleted?: boolean;
}
export interface KeyValue {
  key: string;
  value: string | boolean;
}

export interface AttributeProps extends HTMLAttributes<HTMLInputElement> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  // values: { key: string; value: string; deleted?: boolean }[];
  value: AttributeObject;
  error?: string;
  type: AttributeType;
  disabled?: boolean;

  onChangeValues: { (v: MultiLingualArray): void };
}

const AttributeFormValues: React.FC<AttributeProps> = props => {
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
    disabled,
    onChangeValues,
    ...rest
  } = props;

  const [type, setType] = useState(props.type);

  const [value, setValue] = useState(props.value);

  useEffect(() => {
    setType(props.type);
  }, [props.type]);

  return (
    <fieldset>

      {typeof value !== 'undefined' &&
      value &&
      Object.keys(value).map(attributeset => (
                  <InputText
                      value={value[attributeset]['defaultValue']['fa']}
                      label={value[attributeset]['name']}
                      onChange={e=>{
                        handleChange(e, setValue, value, 'status')
                      }}
                  />
      // )}
      ))}
      {/*<div className={'form-group row '}>*/}
      {/*  <div className="col-sm-2 col-sm-2 col-form-label">{label}</div>*/}
      {/*  {options.map((item, index) => (*/}
      {/*    <div key={index} className={'col-sm-10' + (options.length > 1 ? ' offset-2' : '')}>*/}
      {/*      <MultiLingualOption*/}
      {/*        onChange={e => {*/}

      {/*            handleChange(e, setOptions, options, index)*/}
      {/*            onChangeValues(options);*/}
      {/*          }*/}
      {/*        }*/}
      {/*        value={item}*/}
      {/*        onDelete={e => {}}*/}
      {/*        deleted={false}*/}
      {/*        onRecover={e => {}}*/}
      {/*      />*/}
      {/*    </div>*/}
      {/*  ))}*/}
      {/*  <div className={'col-sm-10' + (options.length > 0 ? ' offset-2' : '')}>*/}
      {/*    <button className="btn btn-primary" onClick={addOption}>*/}
      {/*      <i className="fa fa-plus" />*/}
      {/*    </button>*/}
      {/*  </div>*/}
      {/*</div>*/}
    </fieldset>
  );
};

export default AttributeFormValues;
