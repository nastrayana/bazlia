import {CellProps} from "react-table";
import React from "react";
import GeneralIcon from "../../../../assets/images/landing/shattered.png";
import {Link} from "react-router-dom";
import {Convert} from "../../../../api/datalist";
import {StringFilter} from "../Filters/StringFilter";

export const NameCell = function<T extends object>(
    Header: string,
    accessor: string,
    sortable: boolean,
    filterable: boolean,
    isDeleted: {(item: T | any): boolean},
    link: { (data: any, id?: string): string },
    nameField?: any,
    iconField?: any,
) {
    const Cell = (arg: CellProps<T>) => {
        return NameCellComponent(arg, isDeleted, link, nameField as any, iconField as any);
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

const NameCellComponent = function<T, D extends T & object>(arg: CellProps<D>, isDeleted: {(item: T | any): boolean}, link: { (data: any, id?: string): string }, nameField?: keyof T, iconField?: keyof T) {
    const [value, setValue] = React.useState(
        arg.cell.value
    );
    const [original, setOriginal] = React.useState<T>(
        arg.row.original
    );



    const getName =function():string{
        let nameFieldStr:string = "";

        if(typeof nameField !== "undefined"){
            nameFieldStr = Convert.toString(original[nameField] as any);
        }

        return nameFieldStr;
    }
    const getSrc =function():string{

        let iconFieldStr:string = "";

        if(typeof iconField !== "undefined" ) {
            if (typeof arg.row.original[iconField] === "string") {

                let tmp = arg.row.original[iconField];
                if (typeof tmp === "string") {
                    iconFieldStr = tmp;
                }
            }
        }else{
            iconFieldStr = GeneralIcon;
        }

        return iconFieldStr;
    }
    const hasImage =function():boolean{

        return !!getSrc();
    }




    React.useEffect(() => {
        setValue(arg.cell.value);
    }, [arg.cell.value]);

    React.useEffect(() => {
        setOriginal(arg.row.original);
    }, [arg.row.original]);

    // const value = arg.row.original._id;
    return (
        <>
            <div className="d-flex align-items-center">
                {hasImage() &&(
                    <div className="border d-inline-block rounded-lg overflow-hidden">
                        <img
                            height="50"
                            src={getSrc()}
                        />
                    </div>
                )}
                <div className="d-inline-block">
                    {isDeleted(original) && (
                        <span className="p-2 font-weight-bolder">
                            {getName()}
                  </span>
                    )}
                    {!isDeleted(original) && (
                        <Link to={link(original, value)}>
                    <span className="p-2 font-weight-bolder">

                            {getName()}
                    </span>
                        </Link>
                    )}
                </div>
            </div>
        </>
    );
    // return <input value={value as any} onChange={onChange} onBlur={onBlur} />
};
