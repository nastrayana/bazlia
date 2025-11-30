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
import {BooleanCell  as BooleanCellAlias } from "./Cells/BooleanCell";
import {CounterCell  as CounterCellAlias } from "./Cells/CounterCell";
import {StatusCell  as StatusCellAlias } from "./Cells/StatusCell";
import {ImageCell  as ImageCellAlias } from "./Cells/ImageCell";
import {CategoryCell  as CategoryCellAlias } from "./Cells/CategoryCell";
import {PriceCell  as PriceCellAlias } from "./Cells/PriceCell";
import {StringCell  as StringCellAlias } from "./Cells/StringCell";
import {MLStringCell  as MLStringCellAlias } from "./Cells/MLStringCell";
import {AttributeListCell  as AttributeListCellAlias } from "./Cells/AttributeListCell";
import {BrandCell  as BrandCellAlias } from "./Cells/BrandCell";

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
export const BooleanCell = BooleanCellAlias;
export const CounterCell = CounterCellAlias;
export const StatusCell = StatusCellAlias;
export const ImageCell = ImageCellAlias;
export const CategoryCell = CategoryCellAlias;
export const PriceCell = PriceCellAlias;
export const StringCell = StringCellAlias;
export const MLStringCell = MLStringCellAlias;
export const AttributeListCell = AttributeListCellAlias;
export const BrandCell = BrandCellAlias;





