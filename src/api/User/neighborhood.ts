import instance from "../index";
import {Data, EmptyPromise, getId, ItemManager, ItemRequest, ListItemType} from "../Lib/Item";
import {Convert, getItem, getSimpleList, PageList} from "../datalist";
import {CountryItem, LocationInterface} from "./country";
import {PromiseDataListResponseType} from "../Lib/Promise";


export interface ProvinceItem  extends LocationInterface  {
  name: string;
}
export const ProvinceModel = function(item: ProvinceItem): ProvinceItem {
  return {
    _id: Convert.toStringID(item.id),
    id: Convert.toStringID(item.id),
    name: Convert.toStringID(item.name),
  };
};


export interface ProvinceListPayloadItem {
  countryId: string;
}

// export interface ProvinceManagerRequestInterface extends ItemRequest<ProvinceItem>{
//   list: ListItemType<ProvinceItem, ProvinceListPayloadItem>;
// }


export interface ProvinceManagerInterface extends ItemManager<ProvinceItem, ProvinceListPayloadItem> {
  // request: ProvinceManagerRequestInterface;

}
export const Province: ProvinceManagerInterface = {
  request: {
    list: ({ page, perPage, item }) => {
      if(typeof item !== 'undefined' && typeof item.countryId !== 'undefined'){
        return instance.request({
          method: "GET",
          url:
              process.env.REACT_APP_API_GEO +
              `/provinces?countryId=${item.countryId}&page=${page}&perPage=${perPage}&sort=id&direction=1`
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
        data: Province.mapper(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/order/${getId(item._id)}/edit`,
        data: Province.mapper(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/order/${getId(id)}/delete`
      });
    }
  },
  mapper: ProvinceModel,
  entity: {
    getItem: response => {
      return getItem<ProvinceItem>(response, Province.mapper);
    },
    getList: response => {
      return getSimpleList<ProvinceItem>(response, Province.mapper);
    },
    getLink: item => {
      return `/orders/${getId(item.id)}/edit`;
    }
  }
};
