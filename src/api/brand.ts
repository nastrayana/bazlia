import { Convert, getItem, getList, ItemStatus, MultiLingualArray, MultiLingualText } from './datalist';
import instance from './index';
import { Data, getId, ItemManager } from './Lib/Item';
import {CategoryItem} from "./category";

export interface BrandItem extends Data {
  key: string;
  nameTranslations: MultiLingualText;
  description: MultiLingualText;
  status: ItemStatus;
  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}
export const BrandModel = function (item?:BrandItem):BrandItem {

  let val: BrandItem = <BrandItem>{};

  item = typeof item !== 'undefined' && item ? item : val;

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
}
export interface BrandManagerInterface extends ItemManager<BrandItem> {}

export const Brand: BrandManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: 'GET',
        url: `/pim/brand/list?page=${page}&perPage=${perPage}`,
      });
    },
    get: id => {
      return instance.request({
        method: 'GET',
        url: `/pim/brand/get?field=_id&value=${getId(id)}`,
      });
    },
    create: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/brand/add`,
        data: Brand.mapper(item),
      });
    },
    update: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/brand/${getId(item._id)}/edit`,
        data: Brand.mapper(item),
      });
    },
    delete: id => {
      return instance.request({
        method: 'POST',
        url: `/pim/brand/${getId(id)}/delete`,
      });
    },
  },
  mapper: BrandModel,
  entity: {
    getItem: response => {
      return getItem<BrandItem>(response, Brand.mapper);
    },
    getList: response => {
      return getList<BrandItem>(response, Brand.mapper);
    },
  },
};
