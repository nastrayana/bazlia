import { AddressItem, AddressModel } from "./address";
import {Convert} from "../../datalist";
import {SellerCorpInfoInterface} from "./corp";

export interface SellerFinanceDataInterface {
    accountHolderFamilyName: string,
    accountHolderFirstName: string,
    iban: string
}

export const SellerFinanceDataModel = function(
    item: SellerFinanceDataInterface
): SellerFinanceDataInterface {
    let model: SellerFinanceDataInterface = <SellerFinanceDataInterface>{};
    model.accountHolderFamilyName = Convert.toString(item.accountHolderFamilyName);
    model.accountHolderFirstName = Convert.toString(item.accountHolderFirstName);
    model.iban = Convert.toString(item.iban);
    return model;
};
