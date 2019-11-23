import { Data, DataItem, IdObject } from './Item';
import { ResponseDataGeneral, ResponseDataItem, ResponseDataList, ResponseDataResult } from './Response';
import { DataList } from './List';

export type PromiseGeneralResponseType<T> = Promise<ResponseDataGeneral<T>>;
export type PromiseDataResultResponseType = PromiseGeneralResponseType<ResponseDataResult>;
export type PromiseDataListResponseType<T extends Data> = PromiseGeneralResponseType<DataList<T>>;
export type PromiseDataItemResponseType<T extends Data> = PromiseGeneralResponseType<DataItem<T>>;

export type FuncIdReturnPromiseDataItem<T extends Data> = { (id: IdObject): PromiseDataItemResponseType<T> };
