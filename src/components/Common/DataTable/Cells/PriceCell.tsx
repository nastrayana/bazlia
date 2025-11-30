import {CellProps} from "react-table";
import React from "react";
import {price, Price} from "../../../../api/product";

export const PriceCell = function<T extends object>(
    Header: string,
    accessor: string
) {
    const Cell = (arg: CellProps<T>) => {
        return PriceCellComponent(arg);
    };

    return { Header, Cell, accessor };
};

const PriceCellComponent = function<T extends object>(arg: CellProps<T>) {
    const [value, setValue] = React.useState<Price>(price(arg.cell.value));

    React.useEffect(() => {
        setValue(price(arg.cell.value));
    }, [arg.cell.value]);

    return (
        <>
            <div>
                {value.original ? value.original : 0} {value.currency}
            </div>
        </>
    );
};
