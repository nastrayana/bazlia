import instance from "../index";
import {EmptyPromise, getId, ItemManager} from "../Lib/Item";
import {Convert, getItem, getSimpleList} from "../datalist";
import {CountryItem, LocationInterface} from "./country";


export interface CityItem  extends LocationInterface  {
  name: string;
}
export const CityModel = function(item: CityItem): CityItem {
  return {
    _id: Convert.toStringID(item.id),
    id: Convert.toStringID(item.id),
    name: Convert.toStringID(item.name),
  };
};



export interface CityListPayloadItem {
  provinceId: string;
}

export interface CityManagerInterface extends ItemManager<CityItem, CityListPayloadItem> {}
export const City: CityManagerInterface = {
  request: {
    list: ({ page, perPage, item }) => {
      let provinceId = '';
      if(typeof item !== 'undefined' && typeof item.provinceId !== 'undefined' && item.provinceId){
        provinceId = item.provinceId;
        return instance.request({
          method: "GET",
          url:
              process.env.REACT_APP_API_GEO +
              `/cities?provinceId=${provinceId}&page=${page}&perPage=${perPage}&sort=id&direction=1`
        });
      }
      return EmptyPromise({ page, perPage, item });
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
        data: City.mapper(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/order/${getId(item._id)}/edit`,
        data: City.mapper(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/order/${getId(id)}/delete`
      });
    }
  },
  mapper: CityModel,
  entity: {
    getItem: response => {
      return getItem<CityItem>(response, City.mapper);
    },
    getList: response => {
      return getSimpleList<CityItem>(response, City.mapper);
    },
    getLink: item => {
      return `/orders/${getId(item.id)}/edit`;
    }
  }
};
