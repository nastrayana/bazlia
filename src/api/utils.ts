import instance from "api";
import cookies from "js-cookie";
import axios from "axios";

import ImgFlagIR16 from "../assets/images/flags/16/Iran.png";
import ImgFlagUK16 from "../assets/images/flags/16/United-Kingdom.png";
import ImgFlagIQ16 from "../assets/images/flags/16/Iraq.png";
import ImgFlagTR16 from "../assets/images/flags/16/Turkey.png";
import { DataList } from "./Lib/List";
import { Data } from "./Lib/Item";
import { Convert, LanguagesKey, MultiLingualText } from "./datalist";
import { ChangeEvent } from "react";

export interface MenuItemInterface {
  name: string;
  title: MultiLingualText;
  icon: string;
  path: string;
  static: boolean;
  link: string;
  items: MenuItemInterface[];
}

export const MenuModel = function(item?: MenuItemInterface) {
  item = typeof item !== "undefined" ? item : ({} as MenuItemInterface);
  item.name = Convert.toString(item.name);
  item.title = Convert.toMLText(item.title);
  item.icon = Convert.toString(item.icon);
  item.path = Convert.toString(item.path);
  item.static = Convert.toBool(item.static);
  item.link = Convert.toString(item.link);
  item.items = Convert.toArrayObject(MenuModel, item.items);
  return item;
};

export const LangFlags = {
  [LanguagesKey.fa]: ImgFlagIR16,
  [LanguagesKey.en]: ImgFlagUK16
  // [LanguagesKey.ar]: ImgFlagIQ16,
  // [LanguagesKey.tr]: ImgFlagTR16,
};

export function needAuthentication<T>(fn: (...args: any[]) => T) {
  return function(...args: any[]) {
    if (!instance.defaults.headers["Authorization"]) {
      const userCredentials = cookies.get("userCredentials");
      if (userCredentials) {
        const { accessToken } = JSON.parse(userCredentials);
        instance.defaults.headers["Authorization"] = `Bearer ${accessToken}`;
      }
    }
    return fn(...args);
  };
}

//
// export function setPartialState(state: any, key: any, value: any): any {
//   const newState = Object.assign({}, state);
//   newState[key] = value;
//   return newState;
// }

// export function handleEvent(event: any, setter: any, state: any, key: any): any {
//   setter(setPartialState(state, key, event.target.value));
// }
//
//
// export function handleChange(value: any, setter: any, state: any, key: any): any {
//   setter(setPartialState(state, key, value));
// }

axios.defaults.headers.common["accept"] = "Application/Json";

export function setPartialState(
  state: any,
  key: any,
  value: any,
  index?: any
): any {
  const newState = Array.isArray(state)
    ? Array.from(state)
    : Object.assign({}, state);
  if (typeof index !== "undefined") {
    // if(Array.isArray(newState[key])){
    //   if(typeof newState[key][index] !== 'undefined'){
    //     newState[key].push(value);
    //     return newState;
    //   }
    // }
    console.log(key, index, newState);
    newState[key][index] = value;
  } else {
    newState[key] = value;
  }
  return newState;
}

export function handleEvent<T, K extends keyof T, V, E extends { value: V }>(
  event: ChangeEvent<E>,
  setter: any,
  state: T,
  key: K,
  index?: any
): any {
  setter(setPartialState(state, key, event.target.value as V, index));
}

export function handleChange(
  value: any,
  setter: any,
  state: any,
  key: any,
  index?: any
): any {
  setter(setPartialState(state, key, value, index));
}
export function handleChangeResult<T extends Data>(
  value: any,
  setter: any,
  state: any,
  key: any,
  getCallback: { (st: any): any },
  setCallback: { (st: any): any },
  index?: any
): any {
  // console.log(getCallback(state));
  // console.log(value);
  let partial = setPartialState(getCallback(state), key, value, index);

  setter({ ...state, ...setCallback(partial) });
}
export type TParams = { id: string };

const initialState = { count: 0 };
export function reducerAll(state: any, action: any) {
  switch (action.type) {
    case "reset":
      return initialState;
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
  }
}
