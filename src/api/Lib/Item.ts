import { ResponseData } from "./Response";
import {
  FuncIdReturnPromiseDataItem,
  PromiseDataItemResponseType, PromiseDataListResponseType
} from "./Promise";

import { FuncSetList } from "./List";
import {
  FuncIdReturnPromiseDataResult,
  FuncItemReturnPromiseDataItem,
  FuncPageListReturnPromiseDataList,
  FuncResponseDataItemReturnDataItem,
  FuncResponseDataListReturnDataList,
  Notify,
  PageList
} from "../datalist";
import { processDelete, processItem, processList } from "./Processor";

export interface Data {
  _id: IdObject;
  id: IdObject;
  name: string;
}
export interface DataItem<T extends Data> {
  entity?: string;
  id?: string | number;
  data: T;
}

export type IdString = string;
export type IdOid = { $oid: string };

export type IdObject = IdString | IdOid;

export function getId(id: IdObject): string {
  if (typeof id === "string") {
    return id;
  } else {
    return id.$oid;
  }
}

export type GetItemType<T extends Data> = FuncIdReturnPromiseDataItem<T>;

export type MapIdToItemType<T extends Data> = {
  (child: IdObject, parent: IdObject): Promise<ResponseData<T>>;
};
export type MapItemToItemType<T extends Data, R> = {
  (child: R, parent: IdObject): Promise<ResponseData<T>>;
};
// export type MapIdToItemType<T extends Data> = { (child: IdObject, parent: IdObject): Promise<ResponseData<T>> };

export type FuncSetItem<T extends Data> = { (item: DataItem<T>): void };
export type FuncGetItem<T extends Data> = { (item: DataItem<T>): DataItem<T> };

export type DeleteItemType = FuncIdReturnPromiseDataResult;
export type CreateItemType<T extends Data> = FuncItemReturnPromiseDataItem<T>;
export type UpdateItemType<T extends Data> = FuncItemReturnPromiseDataItem<T>;

export type ListItemType<T extends Data, P = T> = FuncPageListReturnPromiseDataList<T,P>;

export type ItemMapperType<T extends Data> = { (item: T | any): T };

export type GetEntity<T extends Data> = FuncResponseDataItemReturnDataItem<T>;

export type GetEntities<T extends Data> = FuncResponseDataListReturnDataList<T>;

export type GetLink<T extends Data> = { (item: T): string };

export type GetGeneralEntity<T extends Data> = {
  (
    response: ResponseData<DataItem<T>> | undefined,
    mapper: (element: T) => T
  ): DataItem<T>;
};

export interface ItemEntity<T extends Data> {
  getItem: GetEntity<T>;
  getList: GetEntities<T>;
  getLink: GetLink<T>;
}
export interface ItemRequest<T extends Data, P = T> {
  list: ListItemType<T, P>;
  get: GetItemType<T>;
  getById: GetItemType<T>;
  create: CreateItemType<T>;
  update: UpdateItemType<T>;
  delete: DeleteItemType;
}
export interface ItemManager<T extends Data, P = T> {
  request: ItemRequest<T, P>;
  entity: ItemEntity<T>;
  mapper: ItemMapperType<T>;
}
//
//
// interface CreateItemInterface<T extends Data> extends CallToActionItemInterface<T>{
//   create:CreateItemType<T>
// }
//
// interface ErrorHandler {
//
// }


export const EmptyPromise  = function<T extends Data, P>(page: PageList<T, P>): PromiseDataListResponseType<T> {

  let model: PromiseDataListResponseType<T> = {

    then : function<T>(){
      return {} as Promise<T>;
    },
    catch : function<T>(){
    return {} as Promise<T>;
    }
  } as PromiseDataListResponseType<T>;


  return model;
}


type ValidationErrorType = {};

type FuncValidationErrorSetterType<T extends Data> = {
  (errors: ValidationErrorType): void;
};

type FuncCreateItemType<T extends Data, P> = {
  (manager: ItemManager<T, P>, item: T): void;
};

export type FuncSetLoaded = { (val: boolean): void };

export type FuncSetBoolean = { (val: boolean): void };

interface ItemInterface<T extends Data, P> {
  setter?: FuncSetItem<T>;
  errors: FuncValidationErrorSetterType<T>;
  manager: ItemManager<T, P>;
  Create(item: T): void;
  Update(item: T): void;
  List(page: PageList<T, P>, setter: FuncSetList<T>): void;
  Get(id: IdObject): void;
  setLoaded: FuncSetLoaded;
  loaded: boolean;
  setCreated?: FuncSetBoolean;
  created?: boolean;
}

// export class Item<T extends Data, E extends ItemManager<T,P>, P = T> implements ItemInterface<T, P> {
export class Item<T extends Data, P = T> implements ItemInterface<T, P> {
  errors: FuncValidationErrorSetterType<T>;

  setter?: FuncSetItem<T>;

  manager: ItemManager<T, P>;

  setLoaded: FuncSetLoaded;

  setCreated?: FuncSetBoolean;

  loaded: boolean;

  created: boolean;

  private _this: any;

  constructor(
    manager: ItemManager<T, P>,
    setErrors: FuncValidationErrorSetterType<T>,
    setLoaded: FuncSetLoaded,
    loaded: boolean,
    setItem?: FuncSetItem<T>,
    created = false,
    setCreated?: FuncSetBoolean
  ) {
    this.errors = setErrors;

    this.setter = setItem;

    this.manager = manager;

    this.setLoaded = setLoaded;

    this.loaded = loaded;

    this.created = created;

    if (typeof setCreated !== "undefined") {
      this.setCreated = setCreated;
    }
  }

  Create(item: T): void {
    if (typeof this.setter !== "undefined") {
      const request = this.manager.request.create(item);

      processItem<T>(
        request,
        this.setter,
        this.manager.entity.getItem,
        this.setLoaded,
        "Created Successfully!",
        function(response, setter, getter) {
          let data: any = typeof response.data.content.data
            ? response.data.content.data
            : false;
          if (data && data.status !== "OK") {
            setter(getter(response));
          }
        }
      );
    }
  }

  Get(id: string | IdOid | undefined): void {
    if (typeof this.setter !== "undefined") {
      if (typeof id !== "undefined") {
        const request = this.manager.request.get(id);
        processItem<T>(
          request,
          this.setter,
          this.manager.entity.getItem,
          this.setLoaded,
          "",
          function(response, setter, getter) {
            setter(getter(response));
          }
        );
        if (typeof this.setCreated !== "undefined") {
          this.setCreated(true);
        }
      } else {
        this.setter(this.manager.entity.getItem());
        this.setLoaded(true);
      }
    }
  }

  GetById(id: string | IdOid | undefined): void {
    if (typeof this.setter !== "undefined") {
      if (typeof id !== "undefined") {
        let setter: FuncSetItem<T> = this.setter;

        const setCache = function(item: DataItem<T>) {
          localStorage.setItem(
            getId(item.data.id) as string,
            JSON.stringify(item)
          );
          setter(item);
        };

        let str = localStorage.getItem(getId(id));
        if (str) {
          setter(JSON.parse(str));
          this.setLoaded(true);
        } else {
          const request = this.manager.request.getById(id);
          processItem<T>(
            request,
            setCache,
            this.manager.entity.getItem,
            this.setLoaded,
            "",
            function(response, setter, getter) {
              setter(getter(response));
            }
          );
        }

        if (typeof this.setCreated !== "undefined") {
          this.setCreated(true);
        }
      } else {
        this.setter(this.manager.entity.getItem());
        this.setLoaded(true);
      }
    }
  }

  List(page: PageList<T, P>, setter: FuncSetList<T>): void {

    const request = this.manager.request.list(page);

    processList<T>(
      request,
      setter,
      this.manager.entity.getList,
      this.setLoaded
    );
  }

  Update(item: T): void {
    if (typeof this.setter !== "undefined") {
      const request = this.manager.request.update(item);

      processItem<T>(
        request,
        this.setter,
        this.manager.entity.getItem,
        this.setLoaded,
        "Updated Successfully!",
        function(response, setter, getter) {
          if (
            response &&
            typeof response.data !== "undefined" &&
            typeof response.data.content !== "undefined"
          ) {
            let data: any = typeof response.data.content.data
              ? response.data.content.data
              : false;
            if (data && data.status !== "OK") {
              setter(getter(response));
            } else {
              window.location.reload();
            }
          }
        }
      );
    }
  }

  Delete(id: string): void {
    if (Notify.Confirm("Are you sure?")) {
      const request = this.manager.request.delete(id);
      processDelete<T>(
        request,
        this.manager.entity.getItem,
        this.setLoaded,
        "Deleted Successfully!"
      );
    }
  }

  Map<R>(child: R, parent: string, mapper: string): void {
    if (typeof this.setter !== "undefined") {
      const req: any = this.manager.request;
      if (typeof req[mapper] !== "undefined") {
        const request = req[mapper](child, parent);

        processItem<T>(
          request,
          this.setter,
          this.manager.entity.getItem,
          this.setLoaded,
          "Saved Successfully!",
          function(response, setter, getter) {
            setter(getter(response));
          }
        );
      }
    }
  }
}

// export const CreateItem = function<T extends Data>:FuncCreateItemType<T> {
//
// }

export type ItemStringFieldType<T, K extends keyof T> = T[K] extends string ? T[K] : string;
