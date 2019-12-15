import { AddressItem, AddressModel } from "./address";
import {Convert} from "../../datalist";
import {CountryModel} from "../country";
import {ProvinceModel} from "../province";
import {CityModel} from "../city";
import {NeighborhoodModel} from "../neighborhood";

export interface SellerReturnInfoInterface extends AddressItem {}


export const SellerReturnInfoModel = function(
    item: SellerReturnInfoInterface
): SellerReturnInfoInterface {
    let model: SellerReturnInfoInterface = <SellerReturnInfoInterface>{};
    model.postalCode = Convert.toString(item.postalCode);
    model.postalAddress = Convert.toString(item.postalAddress);
    model.country = CountryModel(item.country);
    model.province = ProvinceModel(item.province);
    model.city = CityModel(item.city);
    model.neighborhood = NeighborhoodModel(item.neighborhood);

    return model;
};
