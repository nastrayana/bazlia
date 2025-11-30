import {CellProps} from "react-table";
import React from "react";
import {Convert} from "../../../../api/datalist";
import {StringFilter} from "../Filters/StringFilter";


export const StringCell = function<T extends object>(
    Header: string,
    accessor: string,
    sortable?: boolean,
    filterable?: boolean
) {
    const Cell = (arg: CellProps<T>) => {
        return StringCellComponent(arg);
    };

    const object = {
        Header, Cell, accessor
    } as any

    object.disableFilters = typeof filterable !== "undefined" ? !filterable : true;

    object.disableSorting = typeof sortable !== "undefined" ? !sortable : true;

    if(!object.disableFilters){

        object.Filter = StringFilter;
    }


    return object;
};

const StringCellComponent = function<T extends object>(arg: CellProps<T>) {
    const [value, setValue] = React.useState<string>(
        Convert.toString(arg.cell.value)
    );

    React.useEffect(() => {
        setValue(Convert.toString(arg.cell.value));
    }, [arg.cell.value]);

    return (
        <>
            <div>{value}</div>
        </>
    );
};
