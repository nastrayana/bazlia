import {CellProps, ColumnInstance, UseFiltersColumnProps, UseTableCellProps} from "react-table";
import React, {useEffect, useState} from "react";
import {Convert, getDefaultLanguage, ItemStatus} from "../../../../api/datalist";
import {LangFlags} from "../../../../api/utils";
import Select from "react-select";


export const BooleanFilter = function<T extends object>({column: {filterValue, setFilter}, clearFilter}:UseTableCellProps<T>&{clearFilter:any}) {

    const [value, setValue] = useState(filterValue || null);
    const onClear = function(){
        setValue("");
        setFilter(undefined);
        clearFilter();
    }

    useEffect(()=>{
    }, [value])

    const onChange = function (val:any) {
        if(typeof val !== "undefined"){
            if(val.key !== null){
                setValue(val);
                setFilter(val.key ? 'true' : 'false');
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
                {key:null,value:'All'},
                {key:false,value:'false'},
                {key:true,value:'true'}
            ]}
            getOptionLabel={(v: {key:boolean|string|null, value:boolean|string}) => {
                return v.value as any;
            }}
            getOptionValue={(v: {key:boolean|string|null, value:boolean|string}) => {
                return v.key as any;
            }}
            isMulti={false}
            onChange={onChange}
        />
    </div>
};
