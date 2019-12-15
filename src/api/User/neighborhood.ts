import instance from "../index";
import {Data, EmptyPromise, getId, ItemManager, ItemRequest, ListItemType} from "../Lib/Item";
import {Convert, getItem, getSimpleList, PageList} from "../datalist";
import {CountryItem, LocationInterface, LocationModel} from "./country";
import {PromiseDataListResponseType} from "../Lib/Promise";
import {AddressModel} from "./Seller/address";


export interface NeighborhoodItem  extends LocationInterface  {
  name: string;
}
// export const NeighborhoodModel = function(item: NeighborhoodItem): NeighborhoodItem {
//   return {
//     _id: Convert.toStringID(item.id),
//     id: Convert.toStringID(item.id),
//     name: Convert.toStringID(item.name),
//   };
// };

export const NeighborhoodModel = function(
    item?: NeighborhoodItem
): NeighborhoodItem {
  let model: NeighborhoodItem = LocationModel<
      NeighborhoodItem
      >(item);

  if (typeof item === "undefined" || !item) {
    item = model;
  }

  model._id = Convert.toString(item.id);

  model.id = Convert.toString(item.id);

  model.name = Convert.toString(item.name);
  return model;
};


export interface NeighborhoodListPayloadItem {
  cityId: string;
}

// export interface NeighborhoodManagerRequestInterface extends ItemRequest<NeighborhoodItem>{
//   list: ListItemType<NeighborhoodItem, NeighborhoodListPayloadItem>;
// }


export interface NeighborhoodManagerInterface extends ItemManager<NeighborhoodItem, NeighborhoodListPayloadItem> {
  // request: NeighborhoodManagerRequestInterface;

}
export const Neighborhood: NeighborhoodManagerInterface = {
  request: {
    list: ({ page, perPage, item }) => {
      if(typeof item !== 'undefined' && typeof item.cityId !== 'undefined'){
        return instance.request({
          method: "GET",
          url:
              process.env.REACT_APP_API_GEO +
              `/neighborhoods?cityId=${item.cityId}&page=${page}&perPage=${perPage}&sort=id&direction=1`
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
        data: Neighborhood.mapper(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/order/${getId(item._id)}/edit`,
        data: Neighborhood.mapper(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/order/${getId(id)}/delete`
      });
    }
  },
  mapper: NeighborhoodModel,
  entity: {
    getItem: response => {
      return getItem<NeighborhoodItem>(response, Neighborhood.mapper);
    },
    getList: response => {
      return getSimpleList<NeighborhoodItem>(response, Neighborhood.mapper);
    },
    getLink: item => {
      return `/orders/${getId(item.id)}/edit`;
    }
  }
};
