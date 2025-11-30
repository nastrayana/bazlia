import {CellProps} from "react-table";
import React from "react";
import {Brand, BrandItem} from "../../../../api/brand";
import {LangFlags} from "../../../../api/utils";

export const BrandCell = function<T extends object>(
    Header: string,
    accessor: string
) {
    const Cell = (arg: CellProps<T>) => {
        return BrandCellComponent(arg);
    };

    return { Header, Cell, accessor };
};

const BrandCellComponent = function<T extends object>(arg: CellProps<T>) {
    const [value, setValue] = React.useState<BrandItem>(
        Brand.mapper(arg.cell.value)
    );

    React.useEffect(() => {
        setValue(Brand.mapper(arg.cell.value));
    }, [arg.cell.value]);

    return (
        <>
            <div>
                <div className="d-inline-block">
                    <div className="p-1">
                        <img src={LangFlags.fa} alt="" />
                        <span className="pl-2">{value.nameTranslations.fa}</span>
                    </div>
                    <div className="p-1">
                        <img src={LangFlags.en} alt="" />
                        <span className="pl-2">{value.nameTranslations.en}</span>
                    </div>
                </div>
            </div>
        </>
    );
    // return <input value={value as any} onChange={onChange} onBlur={onBlur} />
};
