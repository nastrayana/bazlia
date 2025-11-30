import React, {
  useEffect,
  useState
} from "react";
import { Data, getId, Item, ItemManager } from "../../api/Lib/Item";
import InputHTMLAttributes, {
  MultipleRelationInputHTMLAttributes,
} from "./InputHTMLAttributes";
import Select from "react-select";
import {useItemList, UseItemListPropsInterface} from "../../api/Lib/Hooks/useItemList";
import {StringCell} from "../Common/DataTable/Cells";
import {City, CityItem} from "../../api/User/city";
import {ProvinceItem} from "../../api/User/province";

export interface CityRelationProps
  extends MultipleRelationInputHTMLAttributes<Data> {
  label?: string;
  required?: boolean;
  example?: string;
  value: CityItem;
  province: ProvinceItem;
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

  const [province, setProvince] = useState<ProvinceItem>(props.province);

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
    btnDelete: false
  };
  const { items, data, load, loaded, setPageItem } = useItemList(attr, City, true);

  useEffect(() => {
    setValue(props.value);
    // load();
  }, [props.value]);


  useEffect(() => {
    if(typeof props.province.id !== "undefined" && props.province.id){
      setProvince(props.province);
      setPageItem({
        provinceId: props.province._id as string
      })
      if(!loaded){

        load();
      }
    }
  }, [props.province]);

  useEffect(() => {
    if(!loaded){
      setPageItem({
        provinceId: props.province.id
      })
    }
  }, [ props.province]);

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
                isDisabled={!loaded}
                onChange={(e:any)=>typeof e !== "undefined" && onChange(e)}
            />
        </div>
      </div>
    </>
  );
};

CityRelation.defaultProps = {};

export default CityRelation;
