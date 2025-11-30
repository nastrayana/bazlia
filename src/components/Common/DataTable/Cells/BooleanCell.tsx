import {CellProps} from "react-table";
import React from "react";
import {Convert} from "../../../../api/datalist";
import {BooleanFilter} from "../Filters/BooleanFilter";

export const BooleanCell = function<T extends object>(
    Header: string,
    accessor: string,
    sortable?: boolean,
    filterable?: boolean
) {
    const Cell = (arg: CellProps<T>) => {
        return BooleanCellComponent(arg);
    };

    const object = {
        Header, Cell, accessor
    } as any

    object.disableFilters = typeof filterable !== "undefined" ? !filterable : true;

    object.disableSorting = typeof sortable !== "undefined" ? !sortable : true;

    if(!object.disableFilters){

        object.Filter = BooleanFilter;
    }


    return object;
};

const BooleanCellComponent = function<T extends object>(arg: CellProps<T>) {
    const [value, setValue] = React.useState<boolean>(
        Convert.toBool(arg.cell.value)
    );

    React.useEffect(() => {
        setValue(Convert.toBool(arg.cell.value));
    }, [arg.cell.value]);

    return (
        <>
            <div
                className={
                    (value ? "text-success" : "text-danger") +
                    " p-1 rounded d-inline-block"
                }
            >
                <i
                    className={
                        (value ? "fa-check-circle" : "fa-times-circle") + " fa fa-2x"
                    }
                />
            </div>
        </>
    );
    // return <input value={value as any} onChange={onChange} onBlur={onBlur} />
};
