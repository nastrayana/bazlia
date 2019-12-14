import {
  Convert,
  getItem,
  getList,
  ItemStatus,
  MultiLingualArray,
  MultiLingualText
} from "../../datalist";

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
