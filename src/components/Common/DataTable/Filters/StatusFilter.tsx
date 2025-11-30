import {CellProps, ColumnInstance, UseFiltersColumnProps, UseTableCellProps} from "react-table";
import React, {useEffect, useState} from "react";
import {Convert, getDefaultLanguage, ItemStatus} from "../../../../api/datalist";
import {handleChange, LangFlags} from "../../../../api/utils";
import BooleanInput from "../../../Input/BooleanInput";
import Select from "react-select";
import {CityItem} from "../../../../api/User/city";


export const StatusFilter = function<T extends object>({column: {filterValue, setFilter}, clearFilter}:UseTableCellProps<T>&{clearFilter:any}) {

    const [value, setValue] = useState(filterValue || '');
    const onClear = function(){
        setValue("");
        setFilter(undefined);
        clearFilter();
    }

    useEffect(()=>{
    }, [value])

    const onChange = function (val:any) {
        if(typeof val !== "undefined"){
            if(val.key){
                setValue(val);
                setFilter(val.key);
            }else{
                onClear()
            }
        }
    }
    return <div className="input-group">
        <Select
            // defaultValue={value}
            className="w-150"
            value={value}
            options={[
                {key:'',value:'All'},
                {key:ItemStatus.inactive,value:ItemStatus.inactive},
                {key:ItemStatus.active,value:ItemStatus.active}
            ]}
            getOptionLabel={(v: {key:string, value:string}) => {
                return v.value;
            }}
            getOptionValue={(v: {key:string, value:string}) => {
                return v.key as string;
            }}
            isMulti={false}
            onChange={onChange}
        />
    </div>
};
