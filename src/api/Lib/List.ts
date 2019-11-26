import { Data, DataItem } from './Item';
import {MetaInterface} from "../attribute";


export interface DataList<T extends Data>{
  data: {
    list: T[],
    orders?: T[],
  };
  entity?: string;
  id?: string | number;
  // meta: {
  //   found: number;
  //   total: number;
  //   perPage: number;
  //   page: number;
  // };
  meta: MetaInterface;
}

export type FuncSetList<T extends Data> = { (item: DataList<T>): void };
export type FuncGetList<T extends Data> = { (item: DataList<T>): DataList<T> };
