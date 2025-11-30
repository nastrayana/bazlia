import {CellProps} from "react-table";
import React from "react";
import {Convert, ItemStatus} from "../../../../api/datalist";
import {StatusFilter} from "../Filters/StatusFilter";

export const StatusCell = function<T extends object>(
    Header: string,
    accessor: string,
    sortable?: boolean,
    filterable?: boolean
) {
    const Cell = (arg: CellProps<T>) => {
        return StatusCellComponent(arg);
    };

    const object = {
        Header, Cell, accessor
    } as any

    object.disableFilters = typeof filterable !== "undefined" ? !filterable : true;

    object.disableSorting = typeof sortable !== "undefined" ? !sortable : true;

    if(!object.disableFilters){

        object.Filter = StatusFilter;
    }


    return object;
};

const StatusCellComponent = function<T extends object>(arg: CellProps<T>) {
    const [value, setValue] = React.useState<ItemStatus>(
        Convert.toEnum(ItemStatus, arg.cell.value)
    );

    React.useEffect(() => {
        setValue(Convert.toEnum(ItemStatus, arg.cell.value));
    }, [arg.cell.value]);

    return (
        <>
            <div
                className={
                    (value === ItemStatus.active ? "text-success" : "text-danger") +
                    " p-1 rounded d-inline-block"
                }
            >
                <i
                    className={
                        (value === ItemStatus.active
                            ? "fa-check-circle"
                            : "fa-times-circle") + " fa fa-2x"
                    }
                />
            </div>
        </>
    );
    // return <input value={value as any} onChange={onChange} onBlur={onBlur} />
};
