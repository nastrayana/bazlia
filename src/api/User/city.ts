import {
  Convert,
  getItem, getList, getSimpleList
} from "../datalist";
import instance from "../index";
import { Data, getId, ItemManager } from "../Lib/Item";

export interface CountryItem  extends LocationInterface  {
  name: string;
}
export const CountryModel = function(item: CountryItem): CountryItem {
  return {
    _id: Convert.toStringID(item.id),
    id: Convert.toStringID(item.id),
    name: Convert.toStringID(item.name),
  };
};

export interface LocationInterface extends Data{
  id: string;
  name: string;
}

export interface ProvinceItem extends LocationInterface {}
export interface CityItem extends LocationInterface {}
export const LocationModel = function<T extends LocationInterface>(
    item?: T
): T {
  let model: T = {} as T;

  if (typeof item !== "undefined" && item) {
    model.id = Convert.toString(item.id);
    model.name = Convert.toString(item.name);
  }

  return model;
};

export interface CountryManagerInterface extends ItemManager<CountryItem> {}

export const Country: CountryManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: "GET",
        url:
            process.env.REACT_APP_API_GEO +
            `/countries?page=${page}&perPage=${perPage}&sort=id&direction=1`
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
      return getSimpleList<CountryItem>(response, Country.mapper);
    },
    getLink: item => {
      return `/orders/${getId(item.id)}/edit`;
    }
  }
};
