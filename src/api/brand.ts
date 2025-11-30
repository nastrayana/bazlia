import {Convert, getItem, getList, ItemStatus, MultiLingualText} from './datalist';
import instance from './index';
import {Data, getId, ItemManager} from './Lib/Item';
import {FilterQuery, SortQuery} from "./Lib/Page";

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

  let model: BrandItem = <BrandItem>{
    status: ItemStatus.active
  };

  item = typeof item !== 'undefined' && typeof item._id !== 'undefined' ? item : model;


  model.status = ItemStatus.active;

  model.id =  Convert.toStringID(item._id);
  model._id =  Convert.toStringID(item._id);
  model.name =  Convert.toString(item.key);
  model.key =  Convert.toString(item.key);
  model.nameTranslations =  Convert.toMLText(item.nameTranslations);
  model.description =  Convert.toMLText(item.description);
  model.status =  Convert.toEnum(ItemStatus, item.status);
  model.updatedBy =  '';
  model.createdBy =  '';
  model.createdAt =  '';
  model.updatedAt =  '';

  return model;
}
export interface BrandManagerInterface extends ItemManager<BrandItem> {}

export const Brand: BrandManagerInterface = {
  request: {
    list: ({ page, perPage, filters, sort }) => {
      return instance.request({
        method: 'GET',
        url: process.env.REACT_APP_API_PIM+`/brand/list?page=${page}&perPage=${perPage}`+FilterQuery<BrandItem>(filters)+SortQuery(sort),
      });
    },
    get: id => {
      return instance.request({
        method: 'GET',
        url: process.env.REACT_APP_API_PIM+`/brand/get?field=name&value=${getId(id)}`,
      });
    },
    getById: id => {
      return instance.request({
        method: 'GET',
        url: process.env.REACT_APP_API_PIM+`/brand/get?field=_id&value=${getId(id)}`,
      });
    },
    create: item => {
      return instance.request({
        method: 'POST',
        url: process.env.REACT_APP_API_PIM+`/brand/add`,
        data: Brand.mapper(item),
      });
    },
    update: item => {
      return instance.request({
        method: 'POST',
        url: process.env.REACT_APP_API_PIM+`/brand/${getId(item._id)}/edit`,
        data: Brand.mapper(item),
      });
    },
    delete: id => {
      return instance.request({
        method: 'POST',
        url: process.env.REACT_APP_API_PIM+`/brand/${getId(id)}/delete`,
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
    getLink: item => {
      return `/pim/brand/${getId(item.name)}/edit`;
    },
  },
};
