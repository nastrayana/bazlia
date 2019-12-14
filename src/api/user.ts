import { AxiosError } from "axios";
import cookies from "js-cookie";

import instance from "api";
import { needAuthentication } from "api/utils";

import {
  Convert,
  getItem,
  getList,
  ItemStatus,
  MultiLingualArray,
  MultiLingualText
} from "./datalist";
// import instance from './index';
import { Data, getId, ItemManager } from "./Lib/Item";
import { ImageFileModel } from "./attribute";
import { CategoryAttributeModel, CategoryItem } from "./category";
import { EnumScope } from "@typescript-eslint/parser/dist/scope/scopes";

export function login({
  username,
  password
}: {
  username: string;
  password: string;
}) {
  return instance
    .request({
      method: "POST",
      url: "api/back-office/user/login",
      data: {
        username,
        password
      }
    })
    .then(resp => {
      const {
        data: { attributes }
      } = resp.data;
      cookies.set("userCredentials", attributes);
      instance.defaults.headers[
        "Authorization"
      ] = `Bearer ${attributes.accessToken}`;
      return resp.data;
    })
    .catch((err: AxiosError) => {
      console.log(err.request);
      throw err;
    });
}

export const signUp = ({ username }: { username: string }) => {
  return instance.request({
    method: "POST",
    url: "api/pwa/user/register",
    data: {
      mobile: username,
      firstName: "name",
      lastName: "name",
      password: "123456"
    }
  });
};

export const getUserList = needAuthentication(function({
  page,
  perPage
}: {
  page: number;
  perPage: number;
}) {
  return instance.request({
    url: `api/back-office/user/list?page=${page}&perPage=${perPage}`
  });
});

export const forgetPasswordRequest = ({ username }: { username: string }) => {
  return instance.request({
    method: "POST",
    url: process.env.REACT_APP_API_USER + `/forgot-password`,
    data: {
      identifier: username
    }
  });
};

export enum UserType {
  customer = "customer",
  seller = "seller",
  operator = "operator"
}

export type CustomerUserType = {
  isCustomer: true;
};

export type SellerUserType = {
  isCustomer: true;
};

export type OperatorUserType = {
  isCustomer: true;
};

export interface SellerUserItem<
  T = CustomerUserType | SellerUserType | OperatorUserType
> extends Data {}

export interface UserRolesInterface {}

export interface UserItem<
  T = CustomerUserType | SellerUserType | OperatorUserType
> extends Data {
  key: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  password: string;
  nationalCode: string;
  userType: UserType[];

  seller?: T extends SellerUserType ? SellerUserItem : null;

  roles: UserRolesInterface[];

  isSeller?: boolean;
  isBuyer?: boolean;
  isCustomer?: boolean;
  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  data?: UserItem;
}
export interface UserItemPayload {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  nationalCode: string;
  // roles: string[];
  // userType: string[];
}
export const UserItemPayloadModel = function(item: UserItem): UserItemPayload {
  let val: UserItemPayload = <UserItemPayload>{};

  return {
    userId: Convert.toString(item.userId),
    firstName: Convert.toString(item.firstName),
    lastName: Convert.toString(item.lastName),
    email: Convert.toString(item.email),
    mobile: Convert.toString(item.mobile),
    nationalCode: "1234567890"
    // roles: Convert.toArray(item.roles),
    // userType: Convert.toArray(item.userType)
  };
};
export enum UserGender {
  female = "female",
  male = "male"
}
export const UserGenderArray = [
  { key: "", value: "" },
  { key: UserGender.female, value: "Female" },
  { key: UserGender.male, value: "Male" }
];

export interface UserManagerInterface extends ItemManager<UserItem> {}

export const User: UserManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_USER +
          `/list?page=${page}&perPage=${perPage}`
      });
    },
    get: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_USER +
          `/get?field=userId&value=${getId(id)}`
      });
    },
    getById: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_USER + `/get?field=_id&value=${getId(id)}`
      });
    },
    create: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/register`,
        data: User.mapper(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/${item._id}/edit`,
        data: UserItemPayloadModel(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/${getId(id)}/delete`
      });
    }
  },
  mapper: item => {
    // let model:UserItem = {} as UserItem;
    item = typeof item.data !== "undefined" ? item.data : item;
    return {
      id: Convert.toStringID(item.id),
      _id: Convert.toStringID(item.id),
      name: Convert.toString(item.mobile),
      key: Convert.toString(item.key),
      userId: Convert.toString(item.userId),
      firstName: Convert.toString(item.firstName),
      lastName: Convert.toString(item.lastName),
      password: Convert.toString(item.password),
      nationalCode: Convert.toString(item.nationalCode),
      mobile: Convert.toString(item.mobile),
      email: Convert.toString(item.email),
      roles: Convert.toArray(item.roles),
      userType: Convert.toArray(item.userType),
      updatedBy: "",
      createdBy: "",
      createdAt: "",
      updatedAt: ""
    };
  },
  entity: {
    getItem: response => {
      return getItem<UserItem>(response, User.mapper);
    },
    getList: response => {
      return getList<UserItem>(response, User.mapper);
    },
    getLink: item => {
      return `/user/${item.userId}/edit`;
    }
  }
};
//
//
// /user/verification/check : check verification code
// /user/address : userAddressAdd
// /user/address/{addressId} : userAddressEdit
