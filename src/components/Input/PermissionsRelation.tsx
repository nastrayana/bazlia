import React, {
  useEffect,
  useState
} from "react";
import { Data, getId, Item, ItemManager } from "../../api/Lib/Item";
import InputHTMLAttributes, {
  MultipleRelationInputHTMLAttributes,
} from "./InputHTMLAttributes";
import Select from "react-select";
import {useItemList} from "../../api/Lib/Hooks/useItemList";
import {StringCell} from "../Common/DataTable/Cells";
import {Permission, PermissionItem} from "../../api/User/permission";
import {log} from "util";

export interface PermissionsRelationProps
  extends MultipleRelationInputHTMLAttributes<Data> {
  label?: string;
  required?: boolean;
  example?: string;
  value: PermissionItem[];
  onChange: { (items: PermissionItem[]): void };
}

const PermissionsRelation: React.FC<PermissionsRelationProps> = props => {
  const {
    defaultValue,
    placeholder,
    onChange,
    label,
    required,
    example,
    ...rest
  } = props;
  const [value, setValue] = useState<PermissionItem[]>(props.value);

  const [hasError, setHasError] = useState(false);


  const columns = [
    StringCell("Name", "name"),
    ];
  const attr = {
    link: (id: any, data: PermissionItem) => `/user/${data.key}`,
    selectable: false,
    title: "Permissions",
    nameField: "name",
    columns: columns,
    btnDelete: false,
    iconField: "icon"
  };
  const { items, data, load, loaded } = useItemList(attr, Permission, true);

  useEffect(() => {
    setValue(props.value);
    load();
  }, [props.value]);
  // useEffect(() => {
  //   onChange(item);
  // }, [item, onChange]);
  return (
    <>
      <div
        className={"form-group row " + (hasError === true ? " has-error" : "")}
      >
        <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>

        {/*<pre>{Array.isArray(item) && 'a'}</pre>*/}
        {/*<pre>{JSON.stringify(item,null,2)}</pre>*/}
        {/*<pre>{JSON.stringify(items.data.list,null,2)}</pre>*/}
        {/*<pre>{JSON.stringify(value,null,2)}</pre>*/}
        <div className="col-sm-10">

            <Select
                // defaultValue={value}
                className="full-width"
                value={value}
                options={items.data.list}
                getOptionLabel={(v: PermissionItem) => {
                  return v.key;
                }}
                getOptionValue={(v: PermissionItem) => {
                  return v.key;
                }}
                isMulti={true}

                onChange={(e:any)=>onChange(e)}
            />
        </div>
      </div>
    </>
  );
};

PermissionsRelation.defaultProps = {};

export default PermissionsRelation;
