import { AddressItem, AddressModel } from "./address";
import {Convert} from "../../datalist";
import {CountryItem, CountryModel} from "../country";
import {ProvinceItem, ProvinceModel} from "../province";
import {CityItem, CityModel} from "../city";
import {NeighborhoodItem, NeighborhoodModel} from "../neighborhood";

export interface SellerReturnInfoInterface extends AddressItem {}


export const SellerReturnInfoModel = function(
    item: SellerReturnInfoInterface
): SellerReturnInfoInterface {
    let model: SellerReturnInfoInterface = <SellerReturnInfoInterface>{};
    model.postalCode = Convert.toString(item.postalCode);
    model.postalAddress = Convert.toString(item.postalAddress);
    model.country =                 CountryModel(typeof item.country !== "undefined" ? item.country : {} as CountryItem);
    model.province =                ProvinceModel(typeof item.province !== "undefined" ? item.province : {} as ProvinceItem);
    model.city =                    CityModel(typeof item.city !== "undefined" ? item.city : {} as CityItem);
    model.neighborhood =            NeighborhoodModel(typeof item.neighborhood !== "undefined" ? item.neighborhood : {} as NeighborhoodItem);

    return model;
};
