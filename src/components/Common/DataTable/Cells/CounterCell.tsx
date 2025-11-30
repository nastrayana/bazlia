import {CellProps} from "react-table";
import React from "react";
import {Convert} from "../../../../api/datalist";

export const CounterCell = function<T extends object>(
    Header: string,
    accessor: string
) {
    const Cell = (arg: CellProps<T>) => {
        return CounterCellComponent(arg);
    };

    return { Header, Cell, accessor };
};
const CounterCellComponent = function<T extends object>(arg: CellProps<T>) {
    const [value, setValue] = React.useState<number>(
        Convert.toArray(arg.cell.value).length
    );

    React.useEffect(() => {
        setValue(Convert.toArray(arg.cell.value).length);
    }, [arg.cell.value]);

    return (
        <>
            <div>{value}</div>
        </>
    );
};
