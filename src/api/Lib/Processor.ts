import { Data, FuncGetItem, FuncSetItem, FuncSetLoaded } from "./Item";
import { FuncGetList, FuncSetList } from "./List";
import {
  PromiseDataItemResponseType,
  PromiseDataListResponseType,
  PromiseDataResultResponseType
} from "./Promise";
import {
  FuncResponseDataItemReturnDataItem,
  FuncResponseDataListReturnDataList,
  Notify
} from "../datalist";
import { ResponseData, ResponseDataItem, ResponseDataList } from "./Response";
import { string } from "prop-types";

// export module Processor{

export function processValidationError<T extends Data>(
  response: ResponseDataItem<T>,
  setItem: FuncSetItem<T>,
  getItem: FuncGetItem<T>
): void;

export function processValidationError<T extends Data>(
  response: ResponseDataList<T>,
  setList: FuncSetList<T>,
  getItem: FuncGetList<T>
): void;

export function processValidationError<T extends Data>(
  response: ResponseData<T>,
  setList: FuncSetList<T> | FuncSetItem<T>,
  getItem: FuncGetList<T> | FuncGetItem<T>
) {}

export function processFatalError<T extends Data>(
  response: ResponseDataItem<T>,
  setItem: FuncSetItem<T>,
  getItem: FuncGetItem<T>
): void;

export function processFatalError<T extends Data>(
  response: ResponseDataList<T>,
  setList: FuncSetList<T>,
  getItem: FuncGetList<T>
): void;

export function processFatalError<T extends Data>(
  response: ResponseData<T>,
  setList: FuncSetList<T> | FuncSetItem<T>,
  getItem: FuncGetList<T> | FuncGetItem<T>
) {}

export function processConflictError<T extends Data>(
  response: ResponseDataItem<T>,
  setItem: FuncSetItem<T>,
  getItem: FuncGetItem<T>
): void;

export function processConflictError<T extends Data>(
  response: ResponseDataList<T>,
  setList: FuncSetList<T>,
  getItem: FuncGetList<T>
): void;

export function processConflictError<T extends Data>(
  response: ResponseData<T>,
  setList: FuncSetList<T> | FuncSetItem<T>,
  getItem: FuncGetList<T> | FuncGetItem<T>
) {}

export function processSuccess<T extends Data>(
  response: ResponseDataItem<T>,
  setItem: FuncSetItem<T>,
  getItem: FuncGetItem<T>
): void;

export function processSuccess<T extends Data>(
  response: ResponseDataList<T>,
  setList: FuncSetList<T>,
  getItem: FuncGetList<T>
): void;

export function processSuccess<T extends Data>(
  response: ResponseData<T>,
  setList: FuncSetList<T> | FuncSetItem<T>,
  getItem: FuncGetList<T> | FuncGetItem<T>
) {}

//

// export function process<T extends Data>(request:PromiseDataListResponseType<T>, setter:FuncSetList<T>, getter:FuncGetList<T>):void ;
// export function process<T extends Data>(request:PromiseDataItemResponseType<T>, setter:FuncSetItem<T>, getter:FuncGetItem<T>):void ;

export function processItem<T extends Data>(
  request: PromiseDataItemResponseType<T>,
  setter: FuncSetItem<T>,
  getter: FuncResponseDataItemReturnDataItem<T>,
  setLoaded: FuncSetLoaded,
  message: string,
  callback: {
    (
      item: ResponseDataItem<T>,
      setter: FuncSetItem<T>,
      getter: FuncResponseDataItemReturnDataItem<T>
    ): void;
  }
  // reset: boolean,
  // loader: {(item,any):void}
  // redirect:string
): void {
  request.then(function(response: any | ResponseDataItem<T>) {
    console.log(response);
    callback(response, setter, getter);
    // if(reload){
    //   setter(getter(response));
    // }else{
    // }
    setLoaded(true);
    if (message) {
      Notify.Success(message);
    }
  });
  request.catch(function(reason) {
    console.log(reason.response);

    console.log(reason);
    if (typeof reason.response === "undefined") {
      return Notify.Error(reason);
    }
    switch (reason.response.status) {
      case 500:
        console.log("error");
        Notify.Error("Fatal Error!");
        break;
      case 422:
        console.log(reason.response);
        const validation: object = reason.response.data.content.data.validation;
        let respo = "";

        let convertToArray = function(
          val: Array<Object>
        ): Array<[string, any]> {
          console.log(val);
          let err: Array<[string, any]> = [];

          val.forEach(function(v, i) {
            Object.entries(v).forEach(function(entval) {
              err.push(entval);
            });
          });

          return err;
        };

        let errors: Array<[string, any]> = Array.isArray(validation)
          ? convertToArray(validation)
          : Object.entries(validation);

        errors.forEach(
          //k:string,v:string[]
          function(arr) {
            respo += "<div><b>" + arr[0] + "</b>:";

            let errs = Array.isArray(arr[1]) ? arr[1] : [arr[1]];
            errs.forEach(function(errmsg: any) {
              respo += "<p>" + errmsg + "</p>";
            });
            respo += "</div>";
          }
        );
        console.log(respo);
        Notify.Error(respo);

        break;
      case 409:
        console.log(reason.response.data);

        Notify.Error(reason.response);
        break;
      case 404:
        if (typeof typeof reason.response.data.content.reason === "string") {
          return Notify.Error(reason.response.data.content.reason);
        }
        break;
      default:
        console.log(reason.response.status);
    }
  });
}
export function processList<T extends Data>(
  request: PromiseDataListResponseType<T>,
  setter: FuncSetList<T>,
  getter: FuncResponseDataListReturnDataList<T>,
  setLoaded: FuncSetLoaded
): void {
  request.then(function(response: any) {
    setter(getter(response));
    setLoaded(true);
  });
  request.catch(function(reason: any) {
    if (typeof reason.response === "undefined") {
      return Notify.Error(reason);
    }
    switch (reason.response.status) {
      case 500:
        console.log("error");
        Notify.Error("Fatal Error!");
        break;
      case 422:
        Notify.Error("Validation Error!");
        break;
      case 409:
        Notify.Error("Conflict Error!");
        break;
      default:
        console.log(reason.response.status);
    }
  });
}

export function processDelete<T extends Data>(
  request: PromiseDataResultResponseType,
  // setter: FuncSetItem<T>,
  getter: FuncResponseDataItemReturnDataItem<T>,
  setLoaded: FuncSetLoaded,
  message: string
  // redirect:string
): void {
  request.then(function(response: any | ResponseDataItem<T>) {
    console.log(response);
    // setter(getter(response));
    setLoaded(true);
    if (message) {
      Notify.Success(message);
    }
  });
  request.catch(function(reason) {
    console.log(reason.response);

    console.log(reason);
    if (typeof reason.response === "undefined") {
      return Notify.Error(reason);
    }
    switch (reason.response.status) {
      case 500:
        console.log("error");
        Notify.Error("Fatal Error!");
        break;
      case 422:
        console.log(reason.response);
        const validation: object = reason.response.data.content.data.validation;
        let respo = "";
        Object.entries(validation).forEach(
          //k:string,v:string[]
          function(arr) {
            respo += "<div><b>" + arr[0] + "</b>:";
            arr[1].forEach(function(errmsg: any) {
              respo += "<p>" + errmsg + "</p>";
            });
            respo += "</div>";
          }
        );
        console.log(respo);
        Notify.Error(respo);

        break;
      case 409:
        console.log(reason.response.data);

        Notify.Error(reason.response);
        break;
      case 404:
        if (typeof typeof reason.response.data.content.reason === "string") {
          return Notify.Error(reason.response.data.content.reason);
        }
        break;
      default:
        console.log(reason.response.status);
    }
  });
}

// }
