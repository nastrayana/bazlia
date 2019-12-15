import { AxiosError, AxiosRequestConfig } from "axios";
import cookies from "js-cookie";

import instance from "api";
import { needAuthentication, TParams } from "api/utils";
import { object, string } from "prop-types";
import React, { useEffect, useReducer, useState } from "react";
import { RouteComponentProps } from "react-router";
import { Column } from "react-table";
import { Data, DataItem, GetItemType, IdObject, IdString } from "./Lib/Item";
import {
  ResponseData,
  ResponseDataItem,
  ResponseDataList,
  ResponseDataResult
} from "./Lib/Response";
import {
  PromiseDataItemResponseType,
  PromiseDataListResponseType,
  PromiseDataResultResponseType
} from "./Lib/Promise";
import { DataList } from "./Lib/List";
import {PageInterface} from "./Lib/Page";
import {
  MetaInterface,
  MetaModel,
  ProductAttributeInterface
} from "./attribute";

export interface DataResult {
  reason?: string;
  code?: string | number;
  data?: string;
}

// export LanguagesKey

export enum LanguagesKey {
  fa = "fa",
  en = "en"
  // ar = 'ar',
  // tr = 'tr',
}

export const ActiveLanguagesKey = [LanguagesKey.fa, LanguagesKey.en];

export interface MultiLingualText {
  [LanguagesKey.fa]: string;
  [LanguagesKey.en]: string;
  // [LanguagesKey.ar]?: string;
  // [LanguagesKey.tr]?: string;
  // ar?:string,
  // tr?:string,
}
export interface MultiLingualNumber {
  [LanguagesKey.fa]: number;
  [LanguagesKey.en]: number;
  // [LanguagesKey.ar]?: number;
  // [LanguagesKey.tr]?: number;
  // ar?:string,
  // tr?:string,
}
export type MultiLingualArray = MultiLingualText[];

export function getDefaultLanguage(): LanguagesKey {
  return LanguagesKey.fa;
}

export const Convert = {
  toMLText: function(
    value?: string | MultiLingualText | undefined,
    required = false
  ): MultiLingualText {
    const val: MultiLingualText = {
      [LanguagesKey.fa]: "",
      [LanguagesKey.en]: ""
      // ar:'',
      // tr:'',
    };

    if (typeof value !== "undefined" && value !== null) {
      if (typeof value === "string") {
        val[getDefaultLanguage()] = value;
        val[LanguagesKey.en] = value;
      } else {
        val[LanguagesKey.fa] = value[LanguagesKey.fa]
          ? value[LanguagesKey.fa]
          : "";
        val[LanguagesKey.en] = value[LanguagesKey.en]
          ? value[LanguagesKey.en]
          : value[LanguagesKey.fa];
        // val.ar = value.ar ? value.ar : 'Untitled';
        // val.tr = value.tr ? value.tr : 'Untitled';
      }
    } else {
      if (required) {
        throw new Error("Validation Error!");
      }
    }

    return val;
  },
  toMLNumber: function(
    value?: string | MultiLingualNumber | number | undefined,
    required = false
  ): MultiLingualNumber {
    const val: MultiLingualNumber = {
      [LanguagesKey.fa]: 0,
      [LanguagesKey.en]: 0
      // ar:'',
      // tr:'',
    };

    if (typeof value !== "undefined" && value !== null) {
      if (typeof value === "string") {
        val[getDefaultLanguage()] = Number(value);
      } else if (typeof value === "number") {
        val[getDefaultLanguage()] = Number(value);
      } else {
        val[LanguagesKey.fa] = value[LanguagesKey.fa]
          ? value[LanguagesKey.fa]
          : 0;
        val[LanguagesKey.en] = value[LanguagesKey.en]
          ? value[LanguagesKey.en]
          : 0;
        // val.ar = value.ar ? value.ar : 'Untitled';
        // val.tr = value.tr ? value.tr : 'Untitled';
      }
    } else {
      if (required) {
        throw new Error("Validation Error!");
      }
    }

    return val;
  },
  toMLArray: function(
    value?: string[] | MultiLingualArray | MultiLingualText | undefined | null,
    required = false
  ): MultiLingualArray {
    const val: MultiLingualArray = [];

    if (typeof value !== "undefined" && value !== null) {
      if (Array.isArray(value)) {
        value.forEach(function(v: string | MultiLingualText | undefined) {
          val.push(Convert.toMLText(v));
        });
      } else {
        if (typeof value[getDefaultLanguage()] !== "undefined") {
          val.push(Convert.toMLText(value));
        }
      }
    } else {
      if (required) {
        throw new Error("Validation Error!");
      }
    }

    return val;
  },

  toString: function(
    value?: string | MultiLingualText | number | undefined,
    required = false
  ): string {
    const val = "";

    if (typeof value !== "undefined" && value !== null) {
      if (typeof value === "string") {
        return value;
      }

      if (typeof value === "number") {
        return (value as any) as string;
      }

      if (typeof value === "object") {
        return value[LanguagesKey.fa];
      }
    } else {
      if (required) {
        throw new Error("Validation Error!");
      }
    }

    return val;
  },
  toNumber: function(
    value?: string | MultiLingualText | number | undefined,
    required = false
  ): number {
    const val = 0;

    if (typeof value !== "undefined" && value !== null) {
      if (typeof value === "string") {
        return Number(value);
      }

      if (typeof value === "number") {
        return Number(value as any);
      }
    } else {
      if (required) {
        throw new Error("Validation Error!");
      }
    }

    return Number(val);
  },
  toStringID: function(
    value?: IdObject | MultiLingualText | number | undefined | any,
    required = false
  ): IdString {
    const val = "";

    if (typeof value !== "undefined" && value !== null) {
      if (typeof value === "string") {
        return value;
      }

      if (typeof value === "number") {
        return (value as any) as string;
      }

      if (typeof value.$oid !== "undefined") {
        return value.$oid as string;
      }
    } else {
      if (required) {
        throw new Error("Validation Error!");
      }
    }

    return val;
  },
  toBool: function(
    value?: string | boolean | number | undefined,
    required = false
  ): boolean {
    let val = false;

    if (typeof value !== "undefined" && value !== null) {
      if (typeof value === "number") {
        val = !!value;
      }
      if (typeof value === "string") {
        val = !!value;
      }

      if (typeof value === "boolean") {
        val = value;
      }
    } else {
      if (required) {
        throw new Error("Validation Error!");
      }
    }

    return val;
  },
  toEnum: function<T>(
    struct: any,
    value?: string | number | undefined,
    required = false
  ): T {
    // let val;

    if (typeof value !== "undefined" && value !== null) {
      if (typeof struct[value] !== "undefined") {
        return struct[value];
      }
    } else {
      if (required) {
        throw new Error("Validation Error!");
      }
    }
    const k = Object.keys(struct).pop();
    if (typeof k !== "undefined") {
      return struct[k.toString()];
    }
    throw new Error("Validation Error!");
  },
  toArray: function<T>(value?: T[] | undefined | null, required = false) {
    if (typeof value !== "undefined" && value !== null) {
      if (typeof value !== "undefined") {
        return value;
      }
    } else {
      if (required) {
        throw new Error("Validation Error!");
      }
    }

    return [];
  },
  toArrayObject: function<T, R = T>(
    setter: (item: R) => T,
    value?: R[] | undefined | null,
    required = false
  ) {
    if (typeof value !== "undefined" && value !== null) {
      if (Array.isArray(value)) {
        const items: T[] = [];
        value.forEach(function(k, i) {
          items.push(setter(k));
        });
        return items;
      }
    } else {
      if (required) {
        throw new Error("Validation Error!");
      }
    }

    return [];
  },
  toArrayClass: function<T>(
    setter: any,
    value?: T[] | undefined | null,
    required = false
  ) {
    if (typeof value !== "undefined" && value !== null) {
      if (typeof value !== "undefined") {
        const items: T[] = [];
        value.forEach(function(k, i) {
          items.push(new setter(k));
        });
        return items;
      }
    } else {
      if (required) {
        throw new Error("Validation Error!");
      }
    }

    return [];
  },
  toObject: function<T>(
    setter: (item?: T) => T,
    value?: T | undefined | null,
    required = false
  ) {
    if (typeof value !== "undefined" && value !== null) {
      return setter(value);
    } else {
      if (required) {
        throw new Error("Validation Error!");
      }
    }

    return setter();
  }
};

// export const getMultiLingualText

export type PageList<T, V> = PageInterface<T, V>;

// export type PageItem<T> = Page.Item.Page<T>;

export type FuncItemReturnPromiseDataItem<T extends Data> = {
  (item: T): PromiseDataItemResponseType<T>;
};
export type FuncIdReturnPromiseDataResult = {
  (id: IdObject): PromiseDataResultResponseType;
};
export type FuncPageListReturnPromiseDataList<T extends Data, P > = {
  (page: PageList<T, P>): PromiseDataListResponseType<T>;
};

export type FuncResponseDataItemReturnDataItem<T extends Data> = {
  (response?: ResponseDataItem<T>): DataItem<T>;
};
export type FuncResponseDataListReturnDataList<T extends Data> = {
  (response?: ResponseDataList<T>): DataList<T>;
};
export type FuncResponseDataResultReturnDataResult = {
  (response?: ResponseDataResult): DataResult;
};

export const getItem = function<T extends Data>(
  response: ResponseData<DataItem<T>> | undefined,
  mapper: (element: T) => T
): DataItem<T> {
  if (typeof response === "undefined") {
    response = {
      data: {
        content: {
          data: {} as T
        }
      }
    } as ResponseData<DataItem<T>>;
  }

  const model: DataItem<T> = response.data.content as DataItem<T>;

  if (
    typeof response.data.content.data !== "undefined" &&
    response.data.content.data !== null
  ) {
    model.data = mapper(response.data.content.data);
  }

  return model;
};
export const getList = function<T extends Data>(
  response: ResponseData<DataList<T>> | undefined,
  mapper: (element: T) => T
): DataList<T> {
  const items: T[] = [];

  if (typeof response === "undefined") {
    response = {
      data: {
        content: {
          meta: MetaModel({} as any)
        }
      }
    } as ResponseData<DataList<T>>;
  }

  // console.log(response);

  const model: DataList<T> = {
    data: {
      list: items
    },
    // meta: {
    //   found: response.data.content.meta.found as number,
    //   total: response.data.content.meta.total ? response.data.content.meta.total : (0 as number),
    //   page: response.data.content.meta.page as number,
    //   perPage: response.data.content.meta.perPage as number,
    // },
    meta: MetaModel(response.data.content.meta)
  };

  if (
    typeof response.data.content.data !== "undefined" &&
    response.data.content.data !== null
  ) {
    if (
      typeof response.data.content.data.list !== "undefined" &&
      response.data.content.data.list !== null
    ) {
      response.data.content.data.list.forEach(function(value, index) {
        items.push(mapper(value));
      });
    }
  }

  model.data.list = items;

  return model;
};
export const getSimpleList = function<T extends Data>(
  response: ResponseData<DataList<T>> | undefined,
  mapper: (element: T) => T
): DataList<T> {
  const items: T[] = [];

  if (typeof response === "undefined") {
    response = {
      data: {
        content: {
          meta: MetaModel({} as any)
        }
      }
    } as ResponseData<DataList<T>>;
  }

  // console.log(response);

  const model: DataList<T> = {
    data: {
      list: items
    },
    // meta: {
    //   found: response.data.content.meta.found as number,
    //   total: response.data.content.meta.total ? response.data.content.meta.total : (0 as number),
    //   page: response.data.content.meta.page as number,
    //   perPage: response.data.content.meta.perPage as number,
    // },
    meta: MetaModel(response.data.content.meta)
  };

  if (
    typeof response.data.content.data !== "undefined" &&
    response.data.content.data !== null
  ) {
    if (
      typeof response.data.content.data !== "undefined" &&
      response.data.content.data !== null
    ) {
      let model:T[] = response.data.content.data as any;
      model.forEach(function(value, index) {
        items.push(mapper(value));
      });
    }
  }

  model.data.list = items;

  return model;
};

export const getOrderList = function<T extends Data>(
  response: ResponseData<DataList<T>> | undefined,
  mapper: (element: T) => T
): DataList<T> {
  const items: T[] = [];

  if (typeof response === "undefined") {
    response = {
      data: {
        content: {
          meta: MetaModel({} as any)
        }
      }
    } as ResponseData<DataList<T>>;
  }

  // console.log(response);

  const model: DataList<T> = {
    data: {
      list: items
    },
    // meta: {
    //   found: response.data.content.meta.found as number,
    //   total: response.data.content.meta.total ? response.data.content.meta.total : (0 as number),
    //   page: response.data.content.meta.page as number,
    //   perPage: response.data.content.meta.perPage as number,
    // },
    meta: MetaModel(response.data.content.meta)
  };

  if (
    typeof response.data.content.data !== "undefined" &&
    response.data.content.data !== null
  ) {
    if (typeof response.data.content.data.orders !== "undefined") {
      response.data.content.data.orders.forEach(function(value, index) {
        items.push(mapper(value));
      });
    }
  }

  model.data.list = items;

  return model;
};

interface DataItemList<T extends DynamicData<Data>> {
  entity?: string;
  id?: string | number;
  data: T;
}

interface DynamicData<T extends Data> {
  [key: string]: T;
}

// export const getCustomList = function<T extends Data, R extends DynamicData<T>>(
//   response: ResponseData<DataItemList<R>> | undefined,
//   mapper: (element: T) => T,
//   callback:{(item:T,items:R[]):DataItemList<R>}
// ): DataList<T> {
//   const items: T[] = [];
//
//   if (typeof response === 'undefined') {
//     response = {
//       data: {
//         content: {
//           meta: MetaModel({} as any),
//         },
//       },
//     } as ResponseData<DataList<T>>;
//   }
//
//   // console.log(response);
//
//   const model: DataList<T> = {
//     data: items,
//     // meta: {
//     //   found: response.data.content.meta.found as number,
//     //   total: response.data.content.meta.total ? response.data.content.meta.total : (0 as number),
//     //   page: response.data.content.meta.page as number,
//     //   perPage: response.data.content.meta.perPage as number,
//     // },
//     meta: MetaModel(response.data.content.meta),
//   };
//
//   if (typeof response.data.content.data !== 'undefined' && response.data.content.data !== null) {
//     model.data = callback(response.data.content.data, items);
//     // response.data.content.data.forEach(function(value, index) {
//     //   items.push(mapper(value));
//     // });
//   }
//
//   model.data = items;
//
//   return model;
// };

// const dataFetchReducer = (state:any, action:any) => {
//   switch (action.type) {
//     case 'FETCH_INIT':
//       return {
//         ...state,
//         isLoading: true,
//         isError: false
//       };
//     case 'FETCH_SUCCESS':
//       return {
//         ...state,
//         isLoading: false,
//         isError: false,
//         data: action.payload,
//       };
//     case 'FETCH_FAILURE':
//       return {
//         ...state,
//         isLoading: false,
//         isError: true,
//       };
//     default:
//       throw new Error();
//   }
// };

// export const useDataApi = (initialUrl:string, initialData:any) => {
//   const [url, setUrl] = useState(initialUrl);
//   const [state, dispatch] = useReducer(dataFetchReducer, {
//     isLoading: false,
//     isError: false,
//     data: initialData,
//   });
//   useEffect(() => {
//     let didCancel = false;
//     const fetchData = async () => {
//       dispatch({ type: 'FETCH_INIT' });
//       try {
//         const result = await instance(url);
//         if (!didCancel) {
//           dispatch({ type: 'FETCH_SUCCESS', payload: result.data });
//         }
//       } catch (error) {
//         if (!didCancel) {
//           dispatch({ type: 'FETCH_FAILURE' });
//         }
//       }
//     };
//     fetchData();
//     return () => {
//       didCancel = true;
//     };
//   }, [url]);
//   return [state, setUrl];
// };

export interface GeneralComponent<T> {
  errors: any;
  loaded: boolean;
  onChange: { (item: T): void };
  onSave?: { (item: T): void };
  onError?: { (item: T): void };
  onCancel?: { (item: T): void };
  item: T;
}

export interface MainComponentInterface<T extends Data> {
  onChange: { (item: T): void };
  onSave: { (item: T | any): void };
  onError: { (item: T): void };
  onCancel: { (item: T): void };
  item: T;
  errors: any;
  loaded: boolean;
  created: boolean;
}

export interface MainListComponentInterface<T, C extends object> {
  items?: T[];
  columns?: Column<C>[];
  errors: any;
  loaded: boolean;
  selected?: T[];
  onSelect?: { (id: string, item: T): void };
  onDelete?: (e: T | string) => void;
  onAdd?: (e: T) => void;
  btnDelete?: boolean;
  btnEdit?: boolean;
  btnSelect?: boolean;
  pagination?: boolean;
}

interface ModalListInterface<T, C extends object>
  extends MainListComponentInterface<T, C> {
  show: boolean;
  onShow: (e: boolean) => void;
}

export interface ModalSingleInterface<T, C extends object> {
  show: boolean;
  onShow: (e: boolean) => void;
}

interface ModalSelectableListInterface<T, C extends object>
  extends ModalListInterface<T, C> {
  onSelect: { (item: string | T): void };
}

export interface ModalSingleSelectListInterface<T, C extends object>
  extends ModalSelectableListInterface<T, C> {
  onSelect: { (v: string | T, item?: T): void };
}

export interface PageComponentProps extends RouteComponentProps<TParams> {}

export enum ItemStatus {
  active = "active",
  inactive = "inactive"
}

// export const request = function (setValue, setError, message) {
//
//
//
// }

export const Notify = {
  toastr: require("toastr/toastr"),
  config: {
    closeButton: true,
    progressBar: true,
    preventDuplicates: true,
    positionClass: "toast-top-right",
    showDuration: "4000",
    hideDuration: "1000",
    timeOut: "7000",
    extendedTimeOut: "1000",
    showEasing: "swing",
    hideEasing: "linear",
    showMethod: "fadeIn",
    hideMethod: "fadeOut"
  },
  Success: function(message: string) {
    this.toastr.success(message, this.config);
  },
  Error: function(message: string) {
    this.toastr.error(message, this.config);
  },
  Info: function(message: string) {
    this.toastr.info(message, this.config);
  },
  Warning: function(message: string) {
    this.toastr.warning(message, this.config);
  },
  Confirm: function(message: string): boolean {
    return window.confirm(message);
  }
};

type GeneralResponseProcessArgsType = {
  onSuccess: { (): void };
  onValidationError: { (): void };
  onConflictError: { (): void };
  onFatalError: { (): void };
};

type ApiRequestFunc<T, R> = { (item: T): Promise<ResponseData<R>> };

export type AbstractConstructable<T> = new (...args: any[]) => T;

export type ClassType<T> = AbstractConstructable<T>;

export class GeneralItem<T> {
  constructor(props?: T) {}
}

export type ModelAttributeType<T> = { [k in keyof T]?: any };
export type ModelAttributeTypeName<T> = keyof GeneralItem<T>;

export function changePartial<T extends Data>(
  state: DataItem<T>,
  val: ModelAttributeType<T>,
  cls: { (state: T): T }
): DataItem<T> {
  const data: T = cls({ ...state.data, ...val });

  return { ...state, ...{ data: data } };
}
//
// interface CallToActionFunctionInterface<T, R extends Data> extends CallToActionInterface {
//   func:ApiRequestFunc<T, R>
// }
//
// interface CallToActionWithIdInterface extends CallToActionInterface {
//   id:IdObject
// }
//
//
//
// // Items
// interface CallToActionItemWithFunctionInterface<T extends Data> extends CallToActionInterface, CallToActionFunctionInterface<DataItem<T>, T>{
//   item:DataItem<T>,
//   setErrors:{(item:T):void}
//   setItem:{(item:DataItem<T>):void},
//   getter: {( response?: ResponseData<DataItem<T>>):DataItem<T> },
// }
//
// interface CustomCallToActionInterface<T, R extends Data> extends CallToActionInterface{
//   func?:ApiRequestFunc<T, R>
// }
//
// interface UpdateItemInterface<T extends Data> extends CallToActionItemInterface<T>{
//   update:UpdateItemType<T>
// }
//
// interface CreateOrUpdateItemInterface<T extends Data> extends UpdateItemInterface<T> , CreateItemInterface<T>{
// }
//
//
// interface DeleteItemInterface extends CallToActionWithIdInterface{
//   delete:DeleteItemType
// }
//

//
//
//
//
//
//
// export const CreateOrUpdateItem  =function<T extends Data>(props:CreateOrUpdateItemInterface<T>) {
//
//   const {update, create, ...rest} = props;
//
//   if (props.item._id === null){
//     CallToActionItem({func:create,...rest} )
//   }else{
//     CallToActionItem({func:update,...rest} )
//   }
// }
//
// export const DeleteItem  =function(props:DeleteItemInterface) {
//
//
//
//   if (props.id === null){
//     CallToAction(props )
//   }
// }
//
// export const CallToAction  =function<T, R extends Data>(props:CallToActionFunctionInterface<T, R>) {
//
//   const {setErrors, func} = props;
//
//   if(typeof func === 'undefined'){
//     return;
//   }
//   let request = func.then(function (response) {
//     Notify.Success('Saved!');
//   })
//   request.catch(function (reason) {
//       switch (reason.response.status) {
//         case 500:
//           console.log('error')
//           Notify.Error('Fatal Error!');
//           break;
//         case 422:
//           Notify.Error('Validation Error!');
//           break;
//         case 409:
//           Notify.Error('Conflict Error!');
//           break;
//         default:
//           console.log(reason.response.status)
//       }
//   })
// }
//
//
//
//
//
//
// export const CallToActionItem =function<T extends Data>(props:CallToActionItemWithFunctionInterface<T>) {
//
//   const {item, setItem, getter, setErrors, func} = props;
//
//   if(typeof func === 'undefined'){
//     return;
//   }
//   let request = func(item).then(function (response) {
//     setItem(getter(response))
//     Notify.Success('Saved!');
//   })
//   request.catch(function (reason) {
//       switch (reason.response.status) {
//         case 500:
//           console.log('error')
//           Notify.Error('Fatal Error!');
//           break;
//         case 422:
//           Notify.Error('Validation Error!');
//           break;
//         case 409:
//           Notify.Error('Conflict Error!');
//           break;
//         default:
//           console.log(reason.response.status)
//       }
//   })
// }

export const ItemManager = {};
