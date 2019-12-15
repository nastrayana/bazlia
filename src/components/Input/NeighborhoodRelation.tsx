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
import {Country,  CountryItem} from "../../api/User/country";
import {Province, ProvinceItem, ProvinceListPayloadItem} from "../../api/User/province";

export interface ProvinceRelationProps
  extends MultipleRelationInputHTMLAttributes<Data> {
  label?: string;
  required?: boolean;
  example?: string;
  value: ProvinceItem;
  country: CountryItem;
  onChange: { (items: ProvinceItem): void };
}


const ProvinceRelation: React.FC<ProvinceRelationProps> = props => {
  const {
    defaultValue,
    placeholder,
    onChange,
    label,
    required,
    example,
    ...rest
  } = props;

  const [value, setValue] = useState<ProvinceItem>(props.value);

  const [hasError, setHasError] = useState(false);


  const columns = [
    StringCell("Name", "name"),
    ];

  const attr = {
    link: (id: any, data: ProvinceItem) => `/user/${data.id}`,
    selectable: false,
    title: "Permissions",
    nameField: "name",
    columns: columns,
    btnDelete: false,
    iconField: "icon"
  } ;

  const { items, data, load, loaded, reload, setPageItem, pageItem, setLazyLoaded } = useItemList(attr, Province, false);


  useEffect(() => {
    if(typeof props.country.id !== "undefined" && props.country.id){
      // setLazyLoaded(true);
      setPageItem({
        countryId: props.country._id as string
      })
    }
  }, []);

  useEffect(() => {
    setValue(props.value);
  }, [ props.value]);


  useEffect(() => {
    if(!loaded){
      setPageItem({
        countryId: props.country.id
      })
    }
  }, [ props.country]);

  useEffect(() => {
  }, []);
  // useEffect(() => {
  //   onChange(item);
  // }, [item, onChange]);

  // const isDisabled = function():boolean{
  //   if(!loaded){
  //     load();
  //   }
  //   return !loaded;
  // }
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
                getOptionLabel={(v: ProvinceItem) => {
                  return v.name;
                }}
                getOptionValue={(v: ProvinceItem) => {
                  return v.id as string;
                }}
                isMulti={false}
                isDisabled={!loaded}
                onChange={(e:any)=>onChange(e)}
            />
        </div>
      </div>
    </>
  );
};

ProvinceRelation.defaultProps = {};

export default ProvinceRelation;
