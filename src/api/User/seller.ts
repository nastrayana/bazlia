import instance from "api/index";
import {Convert, getItem, getList, ItemStatus} from "../datalist";
import {Data, getId, ItemManager, ItemRequest, MapItemToItemType} from "../Lib/Item";
import {InventoryInterface, InventorySourceInterface} from "../inventory";
import {CustomerUserType, OperatorUserType, SellerUserType, UserGender, UserRolesInterface, UserType} from "../user";
import {SellerInfoInterface, SellerInfoModel} from "./Seller/seller";

// export interface SellerItem extends Data {
//   key: string;
//   nameTranslations: MultiLingualText;
//   description: MultiLingualText;
//   status: ItemStatus;
//   updatedBy?: string;
//   createdBy?: string;
//   createdAt?: string;
//   updatedAt?: string;
// }
export interface SellerItem<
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

  status: ItemStatus;

  seller: T extends SellerUserType ? SellerInfoInterface : null;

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
  data?: SellerItem;
}
export interface SellerItemPayload {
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
export const SellerItemPayloadModel = function(
  item: SellerItem
): SellerItemPayload {
  let model: SellerItemPayload = <SellerItemPayload>{};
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
  item: SellerItem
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

const user = {
  id: "000000000000000000000000",
  userId: 1000002,
  firstName: "Ali",
  lastName: "A. Jafari",
  email: "dummyuser@faza.io",
  mobile: "989120000000",
  nationalCode: "1234567890",
  userType: ["operator", "customer", "seller"],
  roles: ["acl-manager"],
  addresses: [
    {
      id: "5dc14bb3388cd50fb03ff862",
      title: "asdasd",
      firstName: "asdad",
      lastName: "asdsdasd",
      country: {
        name: "ایران",
        id: "5db5781a8bd724c3b0ecd8ba"
      },
      city: {
        name: "تهران",
        id: "5db5781b8bd724c3b0ecdb79"
      },
      province: {
        name: "تهران",
        id: "5db5781b8bd724c3b0ecdb54"
      },
      location: {},
      address: "ولی عصر - ارمغان غربی - نبش مهرداد - پلاک 8 غربی",
      addressType: "sssa",
      zipCode: "008542158654",
      phone: "09354412285",
      mobile: "09354412285",
      createdAt: "2019-11-05T10:15:15+0000",
      updatedAt: "2019-11-05T10:15:15+0000"
    },
    {
      id: "5dc694aa5a6abb81007aef57",
      title: "asd",
      firstName: "asda",
      lastName: "asd",
      country: {
        name: "ایران",
        id: "5db5781a8bd724c3b0ecd8ba"
      },
      city: {
        name: "باغ ملك",
        id: "5db5781a8bd724c3b0ecd930"
      },
      province: {
        name: "خوزستان",
        id: "5db5781a8bd724c3b0ecd92b"
      },
      location: {},
      address: "my address",
      zipCode: "1234567890",
      phone: "44122285",
      mobile: "09354412285",
      createdAt: "2019-11-09T10:27:54+0000",
      updatedAt: "2019-11-09T10:27:54+0000"
    },
    {
      id: "5dc698c45a6abb81007aef6d",
      title: "asdads",
      firstName: "asdasd",
      lastName: "asdasd",
      country: {
        name: "ایران",
        id: "5db5781a8bd724c3b0ecd8ba"
      },
      city: {
        name: "بزنجان",
        id: "5db5781a8bd724c3b0ecd97a"
      },
      province: {
        name: "كرمان",
        id: "5db5781a8bd724c3b0ecd971"
      },
      location: {},
      address: "my address",
      zipCode: "1234567890",
      phone: "44122285",
      mobile: "09354412285",
      createdAt: "2019-11-09T10:45:24+0000",
      updatedAt: "2019-11-09T10:45:24+0000"
    }
  ],
  seller: {
    id: 1000001,
    generalInfo: {
      shopDisplayName: "string",
      type: "string",
      email: "string",
      landPhone: "string",
      mobilePhone: "string",
      country: {
        name: "string",
        id: "string"
      },
      province: {
        name: "string",
        id: "string"
      },
      city: {
        name: "string",
        id: "string"
      },
      neighborhood: {
        name: "string",
        id: "string"
      },
      postalAddress: "string",
      postalCode: "string",
      isVATObliged: true
    },
    corpInfo: {
      companyRegisteredName: "string",
      companyRegistrationNumber: "string",
      companyRationalID: "string",
      tradeNumber: "string"
    },
    indivInfo: {
      firstName: "string",
      familyName: "string",
      nationalID: "string",
      nationalIDfrontURL: "string",
      nationalIDbackURL: "string"
    },
    returnInfo: {
      country: {
        name: "string",
        id: "string"
      },
      province: {
        name: "string",
        id: "string"
      },
      city: {
        name: "string",
        id: "string"
      },
      neighborhood: {
        name: "string",
        id: "string"
      },
      postalAddress: "string",
      postalCode: "string"
    },
    contactPerson: {
      firstName: "string",
      familyName: "string",
      mobilePhone: "string",
      email: "string"
    },
    shipmentInfo: {
      sameCity: {
        threshold: 10,
        belowPrice: 10,
        reactionTimeDays: 10
      },
      differentCity: {
        threshold: 10,
        belowPrice: 10,
        reactionTimeDays: 10
      }
    }
  },
  createdAt: "2019-11-01 21:43:27.363 +0000 UTC",
  updatedAt: "2019-11-09 11:23:34.448 +0000 UTC"
};

export interface SellerRequestInterface extends ItemRequest<SellerItem> {
  // addMedia: MapIdToItemType<InventoryInterface>;
  // setDefaultMedia: MapIdToItemType<InventoryInterface>;
  setSellerProfile: MapItemToItemType<SellerItem, SellerInfoInterface>;
  addSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  editSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  listSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  getSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  exportSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  downloadExportSource: MapItemToItemType<
    InventoryInterface,
    InventorySourceInterface
  >;
  // editVariation: MapItemToItemType<InventoryInterface, LegacyProductVariationInterface>;
  // deleteVariation: MapIdToItemType<InventoryInterface>;
}

export interface SellerManagerInterface extends ItemManager<SellerItem> {
  request: SellerRequestInterface;
}

export const Seller: SellerManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_USER +
          `/list?page=${page}&perPage=${perPage}&filter[userType][like]=${UserType.seller}`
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
        data: SellerItemPayloadModel(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/${getId(id)}/delete`
      });
    },
    setSellerProfile: (item, parent) => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/seller/${parent}/profile/edit`,
        data: SellerInfoModel(item)
      });
    },
    addSource: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/user/${getId(item._id)}/delete`
      });
    },
    editSource: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/user/${getId(item._id)}/delete`
      });
    },
    listSource: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/user/${getId(item._id)}/delete`
      });
    },
    getSource: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/user/${getId(item._id)}/delete`
      });
    },
    exportSource: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/user/${getId(item._id)}/delete`
      });
    },
    downloadExportSource: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/user/${getId(item._id)}/delete`
      });
    }
  },
  mapper: item =>SellerModel(item),
  entity: {
    getItem: response => {
      return getItem<SellerItem>(response, Seller.mapper);
    },
    getList: response => {
      return getList<SellerItem>(response, Seller.mapper);
    },
    getLink: item => {
      return `/user/seller/${item.userId}/edit`;
    }
  }
};

export const SellerModel = function(item: SellerItem): SellerItem {

  let model:SellerItem = {} as SellerItem;


  if(typeof item.data !== 'undefined' && item.data){
    item = item.data;
  }
  item = typeof item.data !== "undefined" ? item.data : item;


  model.id =  Convert.toStringID(item.id);
  model._id =  Convert.toStringID(item.id);
  model.name =  Convert.toString(item.mobile);
  model.key =  Convert.toString(item.key);
  model.userId =  Convert.toString(item.userId);
  model.firstName =  Convert.toString(item.firstName);
  model.lastName =  Convert.toString(item.lastName);
  model.gender =  Convert.toEnum(UserGender, item.gender);
  model.nationalCode =  Convert.toString(item.nationalCode);
  model.cardNumber =  Convert.toString(item.cardNumber);
  model.iban =  Convert.toString(item.iban);
  model.mobile =  Convert.toString(item.mobile);
  model.email =  Convert.toString(item.email);
  model.roles =  Convert.toArray(item.roles);
  model.userType =  Convert.toArray(item.userType);
  model.seller = SellerInfoModel(
      typeof item.seller !== "undefined"
          ? item.seller
          : ({} as SellerInfoInterface)
  );

  model.status = typeof item.seller !== "undefined" && item.seller ? ItemStatus.active : ItemStatus.inactive;

  model.updatedBy = ""
  model.createdBy = ""
  model.createdAt = ""
  model.updatedAt = ""

  return  model;
};



export interface SellerRequestInterface extends ItemRequest<SellerItem> {
  // addMedia: MapIdToItemType<InventoryInterface>;
  // setDefaultMedia: MapIdToItemType<InventoryInterface>;
  addSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  editSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  listSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  getSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  exportSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  downloadExportSource: MapItemToItemType<
    InventoryInterface,
    InventorySourceInterface
  >;
  // editVariation: MapItemToItemType<InventoryInterface, LegacyProductVariationInterface>;
  // deleteVariation: MapIdToItemType<InventoryInterface>;
}

export interface SellerManagerInterface extends ItemManager<SellerItem> {
  request: SellerRequestInterface;
}

// export const Seller: SellerManagerInterface = {
//   request: {
//     list: ({ page, perPage }) => {
//       return instance.request({
//         method: 'GET',
//         url: process.env.REACT_APP_API_USER+`/list?page=${page}&perPage=${perPage}`,
//       });
//     },
//     get: id => {
//       return instance.request({
//         method: 'GET',
//         url: process.env.REACT_APP_API_USER+`/get?field=userId&value=${getId(id)}`,
//       });
//     },
//     getById: id => {
//       return instance.request({
//         method: 'GET',
//         url: process.env.REACT_APP_API_USER+`/get?field=_id&value=${getId(id)}`,
//       });
//     },
//     create: item => {
//       return instance.request({
//         method: 'POST',
//         url: process.env.REACT_APP_API_USER+`/register`,
//         data: Seller.mapper(item),
//       });
//     },
//     update: item => {
//       return instance.request({
//         method: 'POST',
//         url: process.env.REACT_APP_API_USER+`/${item._id}/edit`,
//         data: UserItemPayloadModel(item),
//       });
//     },
//     delete: id => {
//       return instance.request({
//         method: 'POST',
//         url: process.env.REACT_APP_API_USER+`/${getId(id)}/delete`,
//       });
//     },
//   },
// };
