import React, {useEffect, useState} from 'react';
import {Convert, getDefaultLanguage, LanguagesKey, MultiLingualArray, MultiLingualText} from "../../../api/datalist";
import {SelectHTMLAttributes} from "../InputHTMLAttributes";

export interface SingleSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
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

const SingleSelect: React.FC<SingleSelectProps> = props => {
  const { status, placeholder, iconName, onChange, message, label, required, example, multiple, error, ...rest } = props;
  const [value, setValue] = useState(Convert.toMLText(props.value));
  const [options, setOptions] = useState(props.options);
  useEffect(() => {
    // setOptions(options);
  }, []);
  return (
      <select
          className="form-control m-b"
          onChange={e => {
            // setValue(e.target.value);
            onChange && onChange(e);
          }}
          value={ value[getDefaultLanguage()] }
          multiple={multiple}
      >
        {options.length > 0 &&
        options.map((item, index) => (
            <option key={index} value={index} selected={item[getDefaultLanguage()] == value[getDefaultLanguage()]}>
              {item[getDefaultLanguage()]}
            </option>
        ))}
      </select>
  );
};

SingleSelect.defaultProps = {
  defaultValue: '',
};

export default SingleSelect;
