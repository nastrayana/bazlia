import instance from "api/index";
import { Convert, getItem, getList } from "../datalist";
import {
  Data,
  getId,
  ItemManager,
  ItemRequest,
  MapItemToItemType
} from "../Lib/Item";
import { InventoryInterface, InventorySourceInterface } from "../inventory";
import {
  CustomerUserType,
  OperatorUserType,
  SellerUserType,
  UserGender,
  UserRolesInterface,
  UserType
} from "../user";
import { SellerInfoInterface, SellerInfoModel } from "./Seller/seller";

// export interface OperatorItem extends Data {
//   key: string;
//   nameTranslations: MultiLingualText;
//   description: MultiLingualText;
//   status: ItemStatus;
//   updatedBy?: string;
//   createdBy?: string;
//   createdAt?: string;
//   updatedAt?: string;
// }
export interface OperatorItem<
  T = CustomerUserType | SellerUserType | OperatorUserType
> extends Data {
  key: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  password?: string;
  nationalCode: string;
  userType: UserType[];
  roles: UserRolesInterface[];

  gender?: UserGender;
  birthDate?: string;
  cardNumber?: string;
  iban?: string;

  isSeller?: boolean;
  isBuyer?: boolean;
  isCustomer?: boolean;
  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  data?: OperatorItem;
}
export interface OperatorItemPayload {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  nationalCode: string;
  gender: string;
  cardNumber: string;
  iban: string;
  // roles: string[];
  // userType: string[];
}
export const OperatorItemPayloadModel = function(
  item: OperatorItem
): OperatorItemPayload {
  let model: OperatorItemPayload = <OperatorItemPayload>{};
  // let model:SellerRegisterPayload = <SellerRegisterPayload>{};

  model.firstName = Convert.toString(item.firstName);
  model.lastName = Convert.toString(item.lastName);
  model.mobile = Convert.toString(item.mobile);

  if (typeof item.email !== "undefined") {
    model.email = Convert.toString(item.email);
  }

  if (typeof item.gender !== "undefined") {
    model.gender = Convert.toEnum(UserGender, item.gender);
  }

  if (typeof item.nationalCode !== "undefined") {
    model.nationalCode = Convert.toString(item.nationalCode);
  }

  if (typeof item.cardNumber !== "undefined") {
    model.cardNumber = Convert.toString(item.cardNumber);
  }

  if (typeof item.iban !== "undefined") {
    model.iban = Convert.toString(item.iban);
  }

  return model;
};

export interface SellerRegisterPayload {
  firstName: string;
  lastName: string;
  mobile: string;
  password: string;
  userType: UserType.seller;
  email?: string;
  gender?: UserGender;
  nationalCode?: string;
  birthDate?: string;
  cardNumber?: string;
  iban?: string;
}
export const SellerRegisterPayloadModel = function(
  item: OperatorItem
): SellerRegisterPayload {
  let model: SellerRegisterPayload = <SellerRegisterPayload>{};

  model.firstName = Convert.toString(item.firstName);
  model.lastName = Convert.toString(item.lastName);
  model.mobile = Convert.toString(item.mobile);
  model.password = Convert.toString(item.password);
  model.userType = UserType.seller;

  if (typeof item.email !== "undefined") {
    model.email = Convert.toString(item.email);
  }

  if (typeof item.gender !== "undefined") {
    model.gender = Convert.toEnum(UserGender, item.gender);
  }

  if (typeof item.nationalCode !== "undefined") {
    model.nationalCode = Convert.toString(item.nationalCode);
  }

  if (typeof item.birthDate !== "undefined") {
    model.birthDate = Convert.toString(item.birthDate);
  }

  if (typeof item.cardNumber !== "undefined") {
    model.cardNumber = Convert.toString(item.cardNumber);
  }

  if (typeof item.iban !== "undefined") {
    model.iban = Convert.toString(item.iban);
  }

  return model;
};

export interface OperatorManagerInterface extends ItemManager<OperatorItem> {}

export const Operator: OperatorManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_USER +
          `/list?page=${page}&perPage=${perPage}&filter[userType][like]=${UserType.operator}`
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
        data: SellerRegisterPayloadModel(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/${item._id}/edit`,
        data: OperatorItemPayloadModel(item)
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
      gender: Convert.toEnum(UserGender, item.gender),
      nationalCode: Convert.toString(item.nationalCode),
      cardNumber: Convert.toString(item.cardNumber),
      iban: Convert.toString(item.iban),
      mobile: Convert.toString(item.mobile),
      email: Convert.toString(item.email),
      roles: Convert.toArray(item.roles),
      userType: Convert.toArray(item.userType),
      seller: SellerInfoModel(
        typeof item.seller !== "undefined"
          ? item.seller
          : ({} as SellerInfoInterface)
      ),
      updatedBy: "",
      createdBy: "",
      createdAt: "",
      updatedAt: ""
    };
  },
  entity: {
    getItem: response => {
      return getItem<OperatorItem>(response, Operator.mapper);
    },
    getList: response => {
      return getList<OperatorItem>(response, Operator.mapper);
    },
    getLink: item => {
      return `/user/operator/${item.userId}/edit`;
    }
  }
};
