import {
  Convert,
  getItem,
  getList,
  ItemStatus,
  MultiLingualArray,
  MultiLingualText
} from "../../datalist";
import {Data, getId, ItemManager} from "../../Lib/Item";
import instance from "../../index";

export interface LocationInterface {
  id: string;
  name: string;
}

export interface CountryItem extends LocationInterface {}
export interface ProvinceItem extends LocationInterface {}
export interface CityItem extends LocationInterface {}

export interface AddressItem {
  country: CountryItem;
  province: ProvinceItem;
  city: CityItem;
  neighborhood: CityItem;
  postalAddress: string;
  postalCode: string;
}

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

export const AddressModel = function<T extends AddressItem>(item?: T): T {
  let model: T = {} as T;

  if (typeof item !== "undefined" && item) {
    model.city = LocationModel<CityItem>(item.city);
    model.country = LocationModel<CountryItem>(item.country);
    model.province = LocationModel<ProvinceItem>(item.province);
    model.neighborhood = LocationModel<CityItem>(item.neighborhood);
    model.postalAddress = Convert.toString(item.postalAddress);
    model.postalCode = Convert.toString(item.postalCode);
  }

  return model;
};



export interface AddressInterface extends Data{
  country: CountryItem;
  province: ProvinceItem;
  city: CityItem;
  neighborhood: CityItem;
  postalAddress: string;
  postalCode: string;
}

export interface AddressManagerInterface
    extends ItemManager<AddressInterface> {}

export const Address: AddressManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: "GET",
        url:
            process.env.REACT_APP_API_PIM +
            `/attribute/list?page=${page}&perPage=${perPage}`
      });
    },
    get: id => {
      return instance.request({
        method: "GET",
        url:
            process.env.REACT_APP_API_PIM +
            `/attribute/get?field=key&value=${getId(id)}`
      });
    },
    getById: id => {
      return instance.request({
        method: "GET",
        url:
            process.env.REACT_APP_API_PIM +
            `/attribute/get?field=_id&value=${getId(id)}`
      });
    },
    create: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/attribute/add`,
        data: Address.mapper(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url:
            process.env.REACT_APP_API_PIM + `/attribute/${getId(item._id)}/edit`,
        data: Address.mapper(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/attribute/${getId(id)}/delete`
      });
    }
  },
  mapper: AddressModel,
  entity: {
    getItem: response => {
      return getItem<AddressInterface>(response, AddressModel);
    },
    getList: response => {
      return getList<AddressInterface>(response, AddressModel);
    },
    getLink: item => {
      return `/pim/attribute/${getId(item.name)}/edit`;
    }
  }
};
