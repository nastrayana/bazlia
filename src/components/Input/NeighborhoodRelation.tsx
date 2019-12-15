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
import {City,  CityItem} from "../../api/User/city";
import {Neighborhood, NeighborhoodItem, NeighborhoodListPayloadItem} from "../../api/User/neighborhood";

export interface NeighborhoodRelationProps
  extends MultipleRelationInputHTMLAttributes<Data> {
  label?: string;
  required?: boolean;
  example?: string;
  value: NeighborhoodItem;
  city: CityItem;
  onChange: { (items: NeighborhoodItem): void };
}


const NeighborhoodRelation: React.FC<NeighborhoodRelationProps> = props => {
  const {
    defaultValue,
    placeholder,
    onChange,
    label,
    required,
    example,
    ...rest
  } = props;

  const [value, setValue] = useState<NeighborhoodItem>(props.value);

  const [hasError, setHasError] = useState(false);


  const columns = [
    StringCell("Name", "name"),
    ];

  const attr = {
    link: (id: any, data: NeighborhoodItem) => `/user/${data.id}`,
    selectable: false,
    title: "Permissions",
    nameField: "name",
    columns: columns,
    btnDelete: false,
    iconField: "icon"
  } ;

  const { items, data, load, loaded, reload, setPageItem, pageItem, setLazyLoaded } = useItemList(attr, Neighborhood, false);


  useEffect(() => {
    if(typeof props.city.id !== "undefined" && props.city.id){
      // setLazyLoaded(true);
      setPageItem({
        cityId: props.city.id as string
      })
    }
  }, []);

  useEffect(() => {
    setValue(props.value);
  }, [ props.value]);


  useEffect(() => {
    if(!loaded){
      setPageItem({
        cityId: props.city.id
      })
    }
  }, [ props.city]);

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
                getOptionLabel={(v: NeighborhoodItem) => {
                  return v.name;
                }}
                getOptionValue={(v: NeighborhoodItem) => {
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

NeighborhoodRelation.defaultProps = {};

export default NeighborhoodRelation;
