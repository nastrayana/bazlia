import { Convert } from "../../datalist";
import { AddressItem, AddressModel } from "./address";

export interface SellerGeneralInfoInterface extends AddressItem {
  shopDisplayName: string;
  type: string;
  email: string;
  landPhone: string;
  mobilePhone: string;
  isVatObliged: boolean;
}

export const SellerGeneralInfoModel = function(
  item?: SellerGeneralInfoInterface
): SellerGeneralInfoInterface {
  let model: SellerGeneralInfoInterface = AddressModel<
    SellerGeneralInfoInterface
  >(item);

  if (typeof item !== "undefined") {
    model.shopDisplayName = Convert.toString(item.shopDisplayName);

    model.type = Convert.toString(item.type);

    model.email = Convert.toString(item.email);

    model.mobilePhone = Convert.toString(item.mobilePhone);

    model.isVatObliged = Convert.toBool(item.isVatObliged);

    model.landPhone = Convert.toString(item.landPhone);
  }

  return model;
};
