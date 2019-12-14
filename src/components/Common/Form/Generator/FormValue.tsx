import React, { HTMLAttributes, useEffect, useState } from "react";
import { AttributeType } from "../../../../api/attribute";
import {
  Convert,
  LanguagesKey,
  ModalSingleSelectListInterface,
  MultiLingualArray,
  MultiLingualText
} from "../../../../api/datalist";

import Select, { ValueType } from "react-select";
import InputText from "../../../Input/Text";
import MultiLingualTextBox from "../../../Input/MultiLingualTextBox";

export interface FormValueProps
  extends Omit<HTMLAttributes<HTMLInputElement>, "defaultValue"> {
  status?: "success" | "danger" | "warning";
  label?: string;
  required?: boolean;
  // values: { key: string; value: string; deleted?: boolean }[];
  value: MultiLingualArray;
  defaultValue?: MultiLingualArray;
  options: MultiLingualArray;
  error?: string;
  type: AttributeType;
  disabled?: boolean;

  onChangeValues: { (v: MultiLingualArray): void };
}

const FormValue: React.FC<FormValueProps> = props => {
  const {
    status,
    placeholder,
    onChange,
    label,
    required,
    error,
    onChangeValues,
    ...rest
  } = props;

  const [disabled, setDisabled] = useState(props.disabled);

  const [options, setOptions] = useState(props.options);
  const [value, setValue] = useState<MultiLingualArray>(props.value);

  const [single, setSingle] = useState<MultiLingualText>(Convert.toMLText());

  const [attrType, setAttrType] = useState<AttributeType>(
    Convert.toEnum(AttributeType, props.type)
  );

  useEffect(() => {
    setValue(props.value);
  }, [props.value]);

  useEffect(() => {
    setOptions(props.options);
  }, [props.options]);

  useEffect(() => {
    setAttrType(props.type);
  }, [props.type]);

  const handleChange = function(v: ValueType<MultiLingualText>) {
    onChangeValues(Convert.toMLArray(v as MultiLingualArray));
  };

  return (
    <fieldset hidden={disabled}>
      {(attrType === AttributeType.list ||
        attrType === AttributeType.listMulti) && (
        <div className={"form-group row "}>
          <div className="col-sm-2 col-sm-2 col-form-label">{label}</div>
          <div className="col-sm-10">
            <Select
              defaultValue={value}
              className="full-width"
              value={value}
              options={options}
              getOptionLabel={(v: MultiLingualText) => {
                return v[LanguagesKey.fa];
              }}
              getOptionValue={(v: MultiLingualText) => {
                console.log(v);
                return v[LanguagesKey.fa];
              }}
              isMulti={attrType === AttributeType.listMulti}
              onChange={handleChange}
            />
          </div>
        </div>
      )}
      {(attrType === AttributeType.textBox ||
        attrType === AttributeType.textField) && (
        <MultiLingualTextBox
          onChange={handleChange}
          label={label}
          value={
            typeof value[0] !== "undefined" ? value[0] : Convert.toMLText()
          }
        />
      )}
      {(attrType === AttributeType.number ||
        attrType === AttributeType.decimal) && (
        <MultiLingualTextBox
          onChange={handleChange}
          label={label}
          value={
            typeof value[0] !== "undefined" ? value[0] : Convert.toMLText()
          }
        />
      )}
      {/*{JSON.stringify(value,null,2)}*/}
    </fieldset>
  );
};
//
// const FormValueElement : FunctionComponent<OptionProps<MultiLingualText>> = props =>{
//   console.log(props);
//   return !props ? (
//       <div >{/* your component internals */}ss</div>
//   ) : null;
// }

export default FormValue;
