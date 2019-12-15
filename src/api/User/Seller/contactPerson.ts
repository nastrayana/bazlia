import { AddressItem, AddressModel } from "./address";
import {Convert} from "../../datalist";
import {CountryModel} from "../country";
import {ProvinceModel} from "../province";
import {CityModel} from "../city";
import {NeighborhoodModel} from "../neighborhood";

export interface SellerContactPersonInterface {
    email: string,
    familyName: string,
    firstName: string,
    mobilePhone: string,
}


export const SellerContactPersonModel = function(
    item: SellerContactPersonInterface
): SellerContactPersonInterface {
    let model: SellerContactPersonInterface = <SellerContactPersonInterface>{};

    model.email = Convert.toString(item.email);
    model.familyName = Convert.toString(item.familyName);
    model.firstName = Convert.toString(item.firstName);
    model.mobilePhone = Convert.toString(item.mobilePhone);

    return model;
};
