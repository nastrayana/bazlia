import {
  Convert,
  getItem, getList
} from "../datalist";
import instance from "../index";
import { Data, getId, ItemManager } from "../Lib/Item";

export interface CountryItem extends Data {
  orderId: string;
  purchasedOn: string;
  basketSize: number;
  billTo: string;
  totalAmount: string;
  paidAmount: string;
  voucher: boolean;
  status: string;
  lastUpdated: string;
  //
  // orderId: string;
  // purchasedOn: string;
  // basketSize: string;
  // billTo: string;
  // totalAmount: string;
  // paidAmount: string;
  // voucher: string;
  // status: string;
  // lastUpdated: string;

  // nameTranslations: MultiLingualText;
  // description: MultiLingualText;
  // status: ItemStatus;
  // updatedBy?: string;
  // createdBy?: string;
  // createdAt?: string;
  // updatedAt?: string;
}
export const CountryModel = function(item: CountryItem): CountryItem {
  return {
    _id: Convert.toStringID(item._id),
    id: Convert.toStringID(item.id),
    name: Convert.toStringID(item.name),
    orderId: Convert.toString(item.orderId),
    purchasedOn: Convert.toString(item.purchasedOn),
    basketSize: Convert.toNumber(item.basketSize),
    billTo: Convert.toString(item.billTo),
    totalAmount: Convert.toString(item.totalAmount),
    paidAmount: Convert.toString(item.paidAmount),
    voucher: Convert.toBool(item.voucher),
    status: Convert.toString(item.status),
    lastUpdated: Convert.toString(item.lastUpdated)
  };
};

export interface CountryItems extends Data {
  orders: CountryItem[];
}

export interface CountryManagerInterface extends ItemManager<CountryItem> {}

export const Country: CountryManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: "GET",
        url: `/order/operator/orderslistview?page=${page}&perPage=${perPage}&sort=id&direction=1`
      });
    },
    get: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_PIM +
          `/order/get?field=orderId&value=${getId(id)}`
      });
    },
    getById: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_PIM +
          `/order/get?field=_id&value=${getId(id)}`
      });
    },
    create: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/order/add`,
        data: Country.mapper(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/order/${getId(item._id)}/edit`,
        data: Country.mapper(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/order/${getId(id)}/delete`
      });
    }
  },
  mapper: CountryModel,
  entity: {
    getItem: response => {
      return getItem<CountryItem>(response, Country.mapper);
    },
    getList: response => {
      return getList<CountryItem>(response, Country.mapper);
    },
    getLink: item => {
      return `/orders/${getId(item.orderId)}/edit`;
    }
  }
};
