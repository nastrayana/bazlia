import {
  Convert,
  getItem,
  getList,
  getOrderList,
  ItemStatus,
  MultiLingualArray,
  MultiLingualText
} from "./datalist";
import instance from "./index";
import { Data, getId, ItemManager } from "./Lib/Item";
import { price } from "./product";

export interface OrderItem extends Data {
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
export const OrderModel = function(item: OrderItem): OrderItem {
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

export interface OrderItems extends Data {
  orders: OrderItem[];
}

// export const OrdersModel = function (item:OrderItems):OrderItem {
//
//   return getCustomList<OrderItem>(response, function (items:OrderItems) {
//     return OrderModel(items.orders)
//   });
// }

export interface OrderManagerInterface extends ItemManager<OrderItem> {}

export const Order: OrderManagerInterface = {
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
        data: Order.mapper(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/order/${getId(item._id)}/edit`,
        data: Order.mapper(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/order/${getId(id)}/delete`
      });
    }
  },
  mapper: OrderModel,
  entity: {
    getItem: response => {
      return getItem<OrderItem>(response, Order.mapper);
    },
    getList: response => {
      return getOrderList<OrderItem>(response, Order.mapper);
    },
    getLink: item => {
      return `/orders/${getId(item.orderId)}/edit`;
    }
  }
};
