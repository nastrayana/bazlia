import {ImageFileInterface} from "../../../../api/attribute";
import {CellProps} from "react-table";
import React from "react";

export const ImageCell = function<T extends ImageFileInterface>(
    Header: string,
    accessor: string
) {
    const Cell = (arg: CellProps<T>) => {
        return ImageCellComponent(arg);
    };

    return { Header, Cell, accessor };
};

const ImageCellComponent = function<T extends ImageFileInterface>(
    arg: CellProps<T>
) {
    const [value, setValue] = React.useState<T>(arg.row.original);

    React.useEffect(() => {
        setValue(arg.row.original);
    }, [arg.row.original]);

    const src = function() {
        return `http://staging-media.faza.io/thumbnail?width=100&height=100&file=${value.filePath}/${value.fileName}`;
    };
    return (
        <div
            className="border rounded d-inline-block bg-muted"
            title={value.fileName}
        >
            {/*<i className="fa fa-file-image-o" />*/}
            <img src={src()} alt="" />
        </div>
    );
    // return <input value={value as any} onChange={onChange} onBlur={onBlur} />
};
