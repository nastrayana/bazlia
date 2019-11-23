import { Data, DataItem, FuncGetItem, FuncSetItem, GetEntity, ItemManager, MapIdToItemType } from './Item';
import { DataList, FuncGetList, FuncSetList } from './List';
import {
  DataResult,
  FuncResponseDataItemReturnDataItem,
  FuncResponseDataListReturnDataList,
  Notify,
} from '../datalist';
import { PromiseDataItemResponseType, PromiseDataListResponseType } from './Promise';
import { isInterfaceExtends } from '@babel/types';

export interface ResponseData<T> {
  data: {
    type: string;
    content: T;
  };
  type?: string;
}

export type ResponseDataGeneral<T> = ResponseData<T>;
export type ResponseDataItem<T extends Data> = ResponseDataGeneral<DataItem<T>>;
export type ResponseDataList<T extends Data> = ResponseDataGeneral<DataList<T>>;
export type ResponseDataResult = ResponseDataGeneral<DataResult>;

interface CallToActionInterface {
  setErrors: { (item: any): void };
}

// interface CallToActionItemInterface<T extends Data> extends CallToActionInterface{
//   item:T,
//   setErrors:{(item:T):void}
//   setItem:{(item:DataItem<T>):void},
//   getter: {( response?: ResponseData<DataItem<T>>):DataItem<T> },
//   manager:ItemManager<T>;
// }

interface ActionItemInteraface<T extends Data> extends CallToActionInterface {
  item: T;
  manager: ItemManager<T>;
  setErrors: { (item: T): void };
  setItem: { (item: DataItem<T>): void };
}

interface ActionListInteraface<T extends Data> extends CallToActionInterface {
  manager: ItemManager<T>;
  setErrors: { (item: T): void };
  setList: { (item: DataItem<T>): void };
}
