import {CellProps} from "react-table";
import React from "react";
import {Attribute, AttributeInterface} from "../../../../api/attribute";
import {Convert} from "../../../../api/datalist";

export const AttributeListCell = function<T extends object>(
    Header: string,
    accessor: string
) {
    const Cell = (arg: CellProps<T>) => {
        return AttributeListCellComponent(arg);
    };

    return { Header, Cell, accessor };
};

const AttributeListCellComponent = function<T extends object>(
    arg: CellProps<T>
) {
    const [value, setValue] = React.useState<AttributeInterface[]>(
        Convert.toArrayObject(Attribute.mapper, arg.cell.value)
    );

    React.useEffect(() => {
        setValue(Convert.toArrayObject(Attribute.mapper, arg.cell.value));
    }, [arg.cell.value]);

    return (
        <>
            <div>
                <div className="d-inline-block">
                    {value.map(attribute => (
                        <div className="row mb-1 mt-1">
                            <div className="col-6">
                                <div className="p-1 font-bold">{attribute.name}</div>
                            </div>
                            {/*<div className="col-6"><div className="p-1">{attribute.value[LanguagesKey.fa]}</div></div>*/}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};
