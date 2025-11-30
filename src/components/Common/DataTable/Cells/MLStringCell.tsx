import {CellProps} from "react-table";
import React from "react";
import {Convert, MultiLingualText} from "../../../../api/datalist";
import {LangFlags} from "../../../../api/utils";


export const MLStringCell = function<T extends object>(
    Header: string,
    accessor: string
) {
    const Cell = (arg: CellProps<T>) => {
        return MLStringCellComponent(arg);
    };

    return { Header, Cell, accessor };
};

const MLStringCellComponent = function<T extends object>(arg: CellProps<T>) {
    const [value, setValue] = React.useState<MultiLingualText>(
        Convert.toMLText(arg.cell.value)
    );

    React.useEffect(() => {
        setValue(Convert.toMLText(arg.cell.value));
    }, [arg.cell.value]);

    return (
        <>
            <div>
                <div className="d-inline-block">
                    <div className="p-1">
                        <img src={LangFlags.fa} alt="" />
                        <span className="pl-2">{value.fa}</span>
                    </div>
                    <div className="p-1">
                        <img src={LangFlags.en} alt="" />
                        <span className="pl-2">{value.en}</span>
                    </div>
                </div>
            </div>
        </>
    );
};
