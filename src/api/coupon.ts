import {
  Convert,
  getItem,
  getList,
  ItemStatus,
  MultiLingualArray,
  MultiLingualText
} from "./datalist";
import instance from "./index";
import { Data, getId, ItemManager } from "./Lib/Item";
import { CategoryItem } from "./category";

export interface CouponTemplateItem extends Data {
  key: string;
  title: string;
  prefix: string;
  useLimit: number;
  count: number;
  length: number;
  isFirstPurchase: boolean;
  nameTranslations: MultiLingualText;
  description: MultiLingualText;
  status: ItemStatus;
  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}
export const CouponTemplateModel = function(
  item?: CouponTemplateItem
): CouponTemplateItem {
  let val: CouponTemplateItem = <CouponTemplateItem>{};

  item = typeof item !== "undefined" && item ? item : val;

  return {
    id: Convert.toStringID(item._id),
    _id: Convert.toStringID(item._id),
    name: Convert.toString(item.title),
    prefix: Convert.toString(item.prefix),
    useLimit: Convert.toNumber(item.useLimit),
    count: Convert.toNumber(item.count),
    length: Convert.toNumber(item.length),
    isFirstPurchase: Convert.toBool(item.isFirstPurchase),
    title: Convert.toString(item.title),
    key: Convert.toString(item.key),
    nameTranslations: Convert.toMLText(item.title),
    description: Convert.toMLText(item.description),
    status: Convert.toEnum(ItemStatus, item.status),
    updatedBy: "",
    createdBy: "",
    createdAt: "",
    updatedAt: ""
  };
};
export interface CouponTemplateManagerInterface
  extends ItemManager<CouponTemplateItem> {}

export const CouponTemplate: CouponTemplateManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_SERVER +
          `coupon-template/all?page=${page}&perPage=${perPage}`
      });
    },
    get: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_SERVER +
          `coupon-template/get?field=id&value=${getId(id)}`
      });
    },
    getById: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_SERVER +
          `coupon-template/get?field=_id&value=${getId(id)}`
      });
    },
    create: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_SERVER + `coupon-template/add`,
        data: CouponTemplate.mapper(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url:
          process.env.REACT_APP_API_SERVER +
          `coupon-template/${getId(item._id)}/edit`,
        data: CouponTemplate.mapper(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url:
          process.env.REACT_APP_API_SERVER +
          `coupon-template/${getId(id)}/delete`
      });
    }
  },
  mapper: CouponTemplateModel,
  entity: {
    getItem: response => {
      return getItem<CouponTemplateItem>(response, CouponTemplate.mapper);
    },
    getList: response => {
      return getList<CouponTemplateItem>(response, CouponTemplate.mapper);
    },
    getLink: item => {
      return `/pimcoupon-template/${getId(item.name)}/edit`;
    }
  }
};
