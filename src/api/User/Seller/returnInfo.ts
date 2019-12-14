import { AddressItem, AddressModel } from "./address";

export interface SellerReturnInfoInterface extends AddressItem {}

export const SellerShipmentInfoModel = (item?: SellerReturnInfoInterface) =>
  AddressModel<SellerReturnInfoInterface>(item);
