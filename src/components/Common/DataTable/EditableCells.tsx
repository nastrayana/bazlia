import React, { useState } from "react";
import { CellProps } from "react-table";
import BooleanInput from "../../Input/BooleanInput";
import {
  AttributeInterface,
  AttributeObjectInterface,
  AttributeType
} from "../../../api/attribute";
import InputText from "../../Input/Text";
import InputSelect from "../../Input/Select";
import { Convert, getDefaultLanguage } from "../../../api/datalist";
import MultiLingualSelect from "../../Input/Elemenet/MultiLingualSelect";
import MultiLingualTextBox from "../../Input/Elemenet/MultiLingualTextBox";

export interface EditableInterface<T> {
  cell: {
    value: T;
  };
  row: {
    index: number;
  };
  column: {
    id: string;
  };
  updateMyData: { (rowIndex: any, columnID: any, value: any): void };
}
//
export const EditableBooleanCell = function<T extends object>(
  Header: string,
  accessor: string,
  callback: { (index: any, id: any, value: any): void }
) {
  const Cell = (arg: CellProps<T>) => {
    return EditableBooleanCellComponent(arg, callback);
  };

  return { Header, Cell, accessor };
};

export const EditableAttributeValueCell = function<
  T extends AttributeInterface
>(
  Header: string,
  accessor: string,
  callback: { (index: any, id: any, value: any): void },
  attribute?: AttributeObjectInterface
) {
  const Cell = (arg: CellProps<T>) => {
    // console.log(arg);
    return EditableAttributeValueCellComponent(arg, callback, attribute);
  };

  return { Header, Cell, accessor };
};

export const EditableTextValueCell = function<T extends AttributeInterface>(
  Header: string,
  accessor: string,
  callback: { (index: any, id: any, value: any): void }
) {
  const Cell = (arg: CellProps<T>) => {
    // console.log(arg);
    return EditableTextValueCellComponent(arg, callback);
  };

  return { Header, Cell, accessor };
};

export const EditableMLTextValueCell = function<T extends AttributeInterface>(
  Header: string,
  accessor: string,
  callback: { (index: any, id: any, value: any): void }
) {
  const Cell = (arg: CellProps<T>) => {
    // console.log(arg);
    return EditableMLTextValueCellComponent(arg, callback);
  };

  return { Header, Cell, accessor };
};

export const EditableBooleanCellComponent = function<T extends object>(
  arg: CellProps<T>,
  setter: { (index: any, id: any, value: any): void }
) {
  const [value, setValue] = React.useState(arg.cell.value);

  // const onChange = (e:any) => {
  //     setValue(e.target.value)
  // }
  const onChange = (e: any) => {
    setValue(e);
    setter(arg.row.index, arg.column.id, e);
  };
  const onBlur = () => {
    setter(arg.row.index, arg.column.id, value);
  };
  React.useEffect(() => {
    setValue(arg.cell.value);
  }, [arg.cell.value]);

  return (
    <BooleanInput
      value={value as any}
      trueValue={true}
      falseValue={false}
      onChange={e => onChange(e)}
    />
  );
  // return <input value={value as any} onChange={onChange} onBlur={onBlur} />
};

export const EditableAttributeValueCellComponent = function<
  T extends AttributeInterface
>(
  arg: CellProps<T>,
  setter: { (index: any, id: any, value: any): void },
  attribute?: AttributeObjectInterface
) {
  const [value, setValue] = React.useState(arg.cell.value);

  const original =
    typeof attribute !== "undefined"
      ? attribute[arg.row.original.name]
      : arg.row.original;
  // const onChange = (e:any) => {
  //     setValue(e.target.value)
  // }
  const onChange = (e: any) => {
    setValue(e);
    setter(arg.row.index, arg.column.id, e);
  };
  const onChangeDropDown = (e: any) => {
    // console.log(e)
    // console.log(original.options)

    setValue(e);
    // setter(arg.row.index, arg.column.id, original.options[e]);
    setter(arg.row.index, arg.column.id, e);
  };
  const onBlur = () => {
    setter(arg.row.index, arg.column.id, value);
  };
  React.useEffect(() => {
    setValue(arg.cell.value);
  }, [arg.cell.value]);

  switch (original.attrType) {
    case AttributeType.list:
    case AttributeType.listMulti:
      return (
        <>
          <MultiLingualSelect
            options={original.options}
            value={value}
            onChange={(e: any) => {
              // setValue(e.target.value);
              // console.log(e);
              onChangeDropDown(e);
            }}
            multiple={false}
          />
          {/*{original.options}*/}
        </>
      );
    case AttributeType.textField:
    case AttributeType.textBox:
      return (
        <>
          <MultiLingualTextBox
            className="form-control"
            value={arg.cell.value}
            onChange={onChange}
            onBlur={onBlur}
          />
          {/*<input className="form-control" value={arg.cell.value} onChange={e => {*/}
          {/*  setValue(e.target.value);*/}
          {/*  onChange && onChange(e);*/}
          {/*}}*/}
          {/*/>*/}
        </>
      );
    case AttributeType.number:
      return (
        <input
          className="form-control"
          value={arg.cell.value}
          onChange={e => {
            setValue(e.target.value);
            onChange && onChange(e);
          }}
        />
      );

    default:
      return <div>{JSON.stringify(original.attrType, null, 2)}</div>;
  }
  // return <input value={value as any} onChange={onChange} onBlur={onBlur} />
};
export const EditableTextValueCellComponent = function<
  T extends AttributeInterface
>(arg: CellProps<T>, setter: { (index: any, id: any, value: any): void }) {
  const [value, setValue] = React.useState(arg.cell.value);

  // const onChange = (e:any) => {
  //     setValue(e.target.value)
  // }
  const onChange = (e: any) => {
    setValue(e);
    setter(arg.row.index, arg.column.id, e);
  };
  const onBlur = () => {
    setter(arg.row.index, arg.column.id, value);
  };
  React.useEffect(() => {
    setValue(arg.cell.value);
  }, [arg.cell.value]);

  return (
    <input
      className="form-control"
      value={arg.cell.value}
      onChange={e => {
        setValue(e.target.value);
        onChange && onChange(e);
      }}
    />
  );

  // return <input value={value as any} onChange={onChange} onBlur={onBlur} />
};
export const EditableMLTextValueCellComponent = function<T extends object>(
  arg: CellProps<T>,
  setter: { (index: any, id: any, val: any): void }
) {
  const [value, setValue] = useState(arg.cell.value);

  const onChange = (e: any) => {
    setValue(Convert.toMLText(e));
  };
  const onBlur = () => {
    setter(arg.row.index, arg.column.id, value);
  };

  return (
    <MultiLingualTextBox
      className="form-control"
      value={value}
      onChange={onChange}
      onBlur={onBlur}
    />
  );

  // return <input value={value as any} onChange={onChange} onBlur={onBlur} />
};

export const EditableTextCellComponent = function<T extends object>(
  arg: CellProps<T>,
  setter: { (index: any, id: any, value: any): void }
) {
  const [value, setValue] = React.useState(arg.cell.value);

  // const onChange = (e:any) => {
  //     setValue(e.target.value)
  // }
  const onChange = (e: any) => {
    setValue(e);
    setter(arg.row.index, arg.column.id, e);
  };
  const onBlur = () => {
    setter(arg.row.index, arg.column.id, value);
  };
  React.useEffect(() => {
    setValue(arg.cell.value);
  }, [arg.cell.value]);

  return (
    <BooleanInput
      value={value as any}
      trueValue={true}
      falseValue={false}
      onChange={e => onChange(e)}
    />
  );
  // return <input value={value as any} onChange={onChange} onBlur={onBlur} />
};
