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
import {Country,  CountryItem} from "../../api/User/country";
import {CityItem} from "../../api/User/city";

export interface CityRelationProps
  extends MultipleRelationInputHTMLAttributes<Data> {
  label?: string;
  required?: boolean;
  example?: string;
  value: CityItem;
  country: CountryItem;
  onChange: { (items: CityItem): void };
}

const CityRelation: React.FC<CityRelationProps> = props => {
  const {
    defaultValue,
    placeholder,
    onChange,
    label,
    required,
    example,
    ...rest
  } = props;

  const [value, setValue] = useState<CityItem>(props.value);

  const [country, setCountry] = useState<CountryItem>(props.country);

  const [hasError, setHasError] = useState(false);


  const columns = [
    StringCell("Name", "name"),
    ];
  const attr = {
    link: (id: any, data: CityItem) => `/user/${data.id}`,
    selectable: false,
    title: "Permissions",
    nameField: "name",
    columns: columns,
    btnDelete: false,
    iconField: "icon"
  };
  const { items, data, load, loaded } = useItemList(attr, Country, true);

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
                getOptionLabel={(v: CityItem) => {
                  return v.name;
                }}
                getOptionValue={(v: CityItem) => {
                  return v.id as string;
                }}
                isMulti={false}

                onChange={(e:any)=>onChange(e)}
            />
        </div>
      </div>
    </>
  );
};

CityRelation.defaultProps = {};

export default CityRelation;
