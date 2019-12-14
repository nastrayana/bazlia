import React, {
  BaseSyntheticEvent,
  HTMLAttributes,
  useEffect,
  useState
} from "react";
import { AttributeType } from "../../../../api/attribute";
import {
  Convert,
  MultiLingualArray,
  MultiLingualText
} from "../../../../api/datalist";
import { handleChange, handleEvent } from "../../../../api/utils";
import MultiLingualOption from "../../../Input/MultiLingualOption";
import MultiLingualTextBox from "../../../Input/Elemenet/MultiLingualTextBox";

export interface FormOptionsProps extends HTMLAttributes<HTMLInputElement> {
  status?: "success" | "danger" | "warning";
  label?: string;
  // values: { key: string; value: string; deleted?: boolean }[];
  value: MultiLingualArray;
  error?: string;
  type: AttributeType;
  disabled?: boolean;

  onChangeValues: { (v: MultiLingualArray): void };
}

const FormOptions: React.FC<FormOptionsProps> = props => {
  const {
    status,
    placeholder,
    onChange,
    label,
    error,
    onChangeValues,
    ...rest
  } = props;

  const [disabled, setDisabled] = useState(props.disabled);

  const [options, setOptions] = useState(props.value);

  const [attrType, setAttrType] = useState(props.type);

  const addOption = function(e: any) {
    const it = {} as MultiLingualText;
    setOptions(options.concat(it));
  };

  const [deleted, setDeleted] = useState<Array<number>>([]);

  const deleteOption = function(index: number) {
    setDeleted(deleted.indexOf(index) === -1 ? [index, ...deleted] : deleted);
  };

  const recoverOption = function(index: number) {
    setDeleted(
      deleted.indexOf(index) !== -1 ? deleted.filter(v => v !== index) : deleted
    );
  };

  const isDeletedOption = function(index: number): boolean {
    return deleted.indexOf(index) !== -1;
  };

  useEffect(() => {
    onChangeValues(
      options.filter((v, i) => {
        return deleted.indexOf(i) === -1;
      })
    );
  }, [deleted, onChangeValues, options]);

  useEffect(() => {
    setDisabled(props.disabled === true);
  }, [props.disabled]);
  useEffect(() => {
    setAttrType(props.type);
  }, [props.type]);

  return (
    <fieldset
      hidden={
        disabled ||
        !(
          attrType === AttributeType.list ||
          attrType === AttributeType.listMulti
        )
      }
    >
      <div className={"form-group row "}>
        <div className="col-sm-2 col-sm-2 col-form-label">{label}</div>
        {options.map((item, index) => (
          <div
            key={index}
            className={"col-sm-10" + (options.length > 1 ? " offset-2" : "")}
          >
            <MultiLingualOption
              onChange={e => {
                handleChange(e, setOptions, options, index);
                onChangeValues(options);
              }}
              value={item}
              onDelete={e => deleteOption(index)}
              deleted={isDeletedOption(index)}
              onRecover={e => recoverOption(index)}
            />
          </div>
        ))}
        <div className={"col-sm-10" + (options.length > 0 ? " offset-2" : "")}>
          <button className="btn btn-primary" onClick={addOption}>
            <i className="fa fa-plus" />
          </button>
        </div>
      </div>
    </fieldset>
  );
};

export default FormOptions;
