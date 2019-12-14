import React from "react";
import { CellProps } from "react-table";
import {
  Attribute,
  AttributeInterface,
  ImageFileInterface
} from "../../../api/attribute";
import {
  Convert,
  ItemStatus,
  LanguagesKey,
  MultiLingualText
} from "../../../api/datalist";
import { Category, CategoryItem } from "../../../api/category";
import { LangFlags } from "../../../api/utils";
import { price, Price } from "../../../api/product";
import { Brand, BrandItem } from "../../../api/brand";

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
export const BooleanCell = function<T extends object>(
  Header: string,
  accessor: string
) {
  const Cell = (arg: CellProps<T>) => {
    return BooleanCellComponent(arg);
  };

  return { Header, Cell, accessor };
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

export const StatusCell = function<T extends object>(
  Header: string,
  accessor: string
) {
  const Cell = (arg: CellProps<T>) => {
    return StatusCellComponent(arg);
  };

  return { Header, Cell, accessor };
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

export const CategoryCell = function<T extends object>(
  Header: string,
  accessor: string
) {
  const Cell = (arg: CellProps<T>) => {
    return CategoryCellComponent(arg);
  };

  return { Header, Cell, accessor };
};

const CategoryCellComponent = function<T extends object>(arg: CellProps<T>) {
  const [value, setValue] = React.useState<CategoryItem>(
    Category.mapper(arg.cell.value)
  );

  React.useEffect(() => {
    setValue(Category.mapper(arg.cell.value));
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

export const StringCell = function<T extends object>(
  Header: string,
  accessor: string
) {
  const Cell = (arg: CellProps<T>) => {
    return StringCellComponent(arg);
  };

  return { Header, Cell, accessor };
};

const StringCellComponent = function<T extends object>(arg: CellProps<T>) {
  const [value, setValue] = React.useState<string>(
    Convert.toString(arg.cell.value)
  );

  React.useEffect(() => {
    setValue(Convert.toString(arg.cell.value));
  }, [arg.cell.value]);

  return (
    <>
      <div>{value}</div>
    </>
  );
};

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
