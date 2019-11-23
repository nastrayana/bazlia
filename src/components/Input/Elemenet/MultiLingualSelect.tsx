import React, {useEffect, useState} from 'react';
import {Convert, getDefaultLanguage, LanguagesKey, MultiLingualArray, MultiLingualText} from "../../../api/datalist";
import {SelectHTMLAttributes} from "../InputHTMLAttributes";

export interface MultiLingualSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  status?: 'success' | 'danger' | 'warning';
  value: MultiLingualText;
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  options: MultiLingualArray;
  error?: string;
  multiple: boolean;
}

const MultiLingualSelect: React.FC<MultiLingualSelectProps> = props => {
  const { status, placeholder, iconName, onChange, message, label, required, example, multiple, error, ...rest } = props;
  const [defaultValue, setDefaultValue] = useState(Convert.toMLText(props.value));
  const [value, setValue] = useState(0);
  const [options, setOptions] = useState(props.options);
  useEffect(() => {

  }, [value]);
  useEffect(() => {
    setOptions(props.options);
  }, [props.options]);
  return (
      <>
        {/*selected={defaultValue[getDefaultLanguage()] === item[getDefaultLanguage()]}*/}
      <select
          className="form-control m-b"
          onChange={e => {
            // setValue(options[e.target.value as number]);
            setValue(Number(e.target.value))
            // setDefaultValue(options[Number(e.target.value)])
            onChange(options[Number(e.target.value)])
            // console.log(e.target.value);
          }}
          // onBlur={onChange(defaultValue)}
          value={ value }
          multiple={multiple}
      >
        {options.length > 0 &&
        options.map((item, index) => (
            <option key={index} value={index}>
              {item[getDefaultLanguage()]}
            </option>
        ))}
      </select>
        {/*{JSON.stringify(defaultValue)}*/}
      </>
  );
};

MultiLingualSelect.defaultProps = {
  defaultValue: '',
};

export default MultiLingualSelect;
