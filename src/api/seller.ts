import { AxiosError } from 'axios';
import cookies from 'js-cookie';

import instance from 'api';
import { needAuthentication } from 'api/utils';

import { Convert, getItem, getList, ItemStatus, MultiLingualArray, MultiLingualText } from './datalist';
// import instance from './index';
import {Data, getId, ItemManager, ItemRequest, MapItemToItemType} from './Lib/Item';
import {InventoryInterface, InventorySourceInterface} from "./inventory";

export interface SellerItem extends Data {
  key: string;
  nameTranslations: MultiLingualText;
  description: MultiLingualText;
  status: ItemStatus;
  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}

const user = {
  id: '000000000000000000000000',
  userId: 1000002,
  firstName: 'Ali',
  lastName: 'A. Jafari',
  email: 'dummyuser@faza.io',
  mobile: '989120000000',
  nationalCode: '1234567890',
  userType: ['operator', 'customer', 'seller'],
  roles: ['acl-manager'],
  addresses: [
    {
      id: '5dc14bb3388cd50fb03ff862',
      title: 'asdasd',
      firstName: 'asdad',
      lastName: 'asdsdasd',
      country: {
        name: 'ایران',
        id: '5db5781a8bd724c3b0ecd8ba',
      },
      city: {
        name: 'تهران',
        id: '5db5781b8bd724c3b0ecdb79',
      },
      province: {
        name: 'تهران',
        id: '5db5781b8bd724c3b0ecdb54',
      },
      location: {},
      address: 'ولی عصر - ارمغان غربی - نبش مهرداد - پلاک 8 غربی',
      addressType: 'sssa',
      zipCode: '008542158654',
      phone: '09354412285',
      mobile: '09354412285',
      createdAt: '2019-11-05T10:15:15+0000',
      updatedAt: '2019-11-05T10:15:15+0000',
    },
    {
      id: '5dc694aa5a6abb81007aef57',
      title: 'asd',
      firstName: 'asda',
      lastName: 'asd',
      country: {
        name: 'ایران',
        id: '5db5781a8bd724c3b0ecd8ba',
      },
      city: {
        name: 'باغ ملك',
        id: '5db5781a8bd724c3b0ecd930',
      },
      province: {
        name: 'خوزستان',
        id: '5db5781a8bd724c3b0ecd92b',
      },
      location: {},
      address: 'my address',
      zipCode: '1234567890',
      phone: '44122285',
      mobile: '09354412285',
      createdAt: '2019-11-09T10:27:54+0000',
      updatedAt: '2019-11-09T10:27:54+0000',
    },
    {
      id: '5dc698c45a6abb81007aef6d',
      title: 'asdads',
      firstName: 'asdasd',
      lastName: 'asdasd',
      country: {
        name: 'ایران',
        id: '5db5781a8bd724c3b0ecd8ba',
      },
      city: {
        name: 'بزنجان',
        id: '5db5781a8bd724c3b0ecd97a',
      },
      province: {
        name: 'كرمان',
        id: '5db5781a8bd724c3b0ecd971',
      },
      location: {},
      address: 'my address',
      zipCode: '1234567890',
      phone: '44122285',
      mobile: '09354412285',
      createdAt: '2019-11-09T10:45:24+0000',
      updatedAt: '2019-11-09T10:45:24+0000',
    },
  ],
  seller: {
    id: 1000001,
    generalInfo: {
      shopDisplayName: 'string',
      type: 'string',
      email: 'string',
      landPhone: 'string',
      mobilePhone: 'string',
      country: {
        name: 'string',
        id: 'string',
      },
      province: {
        name: 'string',
        id: 'string',
      },
      city: {
        name: 'string',
        id: 'string',
      },
      neighborhood: {
        name: 'string',
        id: 'string',
      },
      postalAddress: 'string',
      postalCode: 'string',
      isVATObliged: true,
    },
    corpInfo: {
      companyRegisteredName: 'string',
      companyRegistrationNumber: 'string',
      companyRationalID: 'string',
      tradeNumber: 'string',
    },
    indivInfo: {
      firstName: 'string',
      familyName: 'string',
      nationalID: 'string',
      nationalIDfrontURL: 'string',
      nationalIDbackURL: 'string',
    },
    returnInfo: {
      country: {
        name: 'string',
        id: 'string',
      },
      province: {
        name: 'string',
        id: 'string',
      },
      city: {
        name: 'string',
        id: 'string',
      },
      neighborhood: {
        name: 'string',
        id: 'string',
      },
      postalAddress: 'string',
      postalCode: 'string',
    },
    contactPerson: {
      firstName: 'string',
      familyName: 'string',
      mobilePhone: 'string',
      email: 'string',
    },
    shipmentInfo: {
      sameCity: {
        threshold: 10,
        belowPrice: 10,
        reactionTimeDays: 10,
      },
      differentCity: {
        threshold: 10,
        belowPrice: 10,
        reactionTimeDays: 10,
      },
    },
  },
  createdAt: '2019-11-01 21:43:27.363 +0000 UTC',
  updatedAt: '2019-11-09 11:23:34.448 +0000 UTC',
};

export interface SellerRequestInterface extends ItemRequest<SellerItem> {
  // addMedia: MapIdToItemType<InventoryInterface>;
  // setDefaultMedia: MapIdToItemType<InventoryInterface>;
  addSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  editSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  listSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  getSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  exportSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
  downloadExportSource: MapItemToItemType<InventoryInterface, InventorySourceInterface>;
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
        method: 'GET',
        url: `/pim/user/list?page=${page}&perPage=${perPage}`,
      });
    },
    get: id => {
      return instance.request({
        method: 'GET',
        url: `/pim/user/get?field=_id&value=${getId(id)}`,
      });
    },
    create: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/user/add`,
        data: Seller.mapper(item),
      });
    },
    update: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/user/${getId(item._id)}/edit`,
        data: Seller.mapper(item),
      });
    },
    delete: id => {
      return instance.request({
        method: 'POST',
        url: `/pim/user/${getId(id)}/delete`,
      });
    },
    addSource: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/user/${getId(item._id)}/delete`,
      });
    },
    editSource: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/user/${getId(item._id)}/delete`,
      });
    },
    listSource: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/user/${getId(item._id)}/delete`,
      });
    },
    getSource: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/user/${getId(item._id)}/delete`,
      });
    },
    exportSource: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/user/${getId(item._id)}/delete`,
      });
    },
    downloadExportSource: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/user/${getId(item._id)}/delete`,
      });
    },
  },
  mapper: item => {
    return {
      id: Convert.toStringID(item._id),
      _id: Convert.toStringID(item._id),
      name: Convert.toString(item.name),
      key: Convert.toString(item.key),
      nameTranslations: Convert.toMLText(item.nameTranslations),
      description: Convert.toMLText(item.description),
      status: Convert.toEnum(ItemStatus, item.status),
      updatedBy: '',
      createdBy: '',
      createdAt: '',
      updatedAt: '',
    };
  },
  entity: {
    getItem: response => {
      return getItem<SellerItem>(response, Seller.mapper);
    },
    getList: response => {
      return getList<SellerItem>(response, Seller.mapper);
    },
  },
};
