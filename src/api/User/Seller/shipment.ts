import { Convert } from "../../datalist";

export interface SellerShipmentInfoInterface {
  sameCity: SellerShipmentInfoCityInterface;
  differentCity: SellerShipmentInfoCityInterface;
}

export const SellerShipmentInfoModel = function(
  item: SellerShipmentInfoInterface
): SellerShipmentInfoInterface {
  let model: SellerShipmentInfoInterface = <SellerShipmentInfoInterface>{};

  let city: SellerShipmentInfoCityInterface =
    typeof item.sameCity !== "undefined"
      ? item.sameCity
      : ({} as SellerShipmentInfoCityInterface);

  model.sameCity = SellerShipmentInfoCityModel(city);

  city =
    typeof item.differentCity !== "undefined"
      ? item.differentCity
      : ({} as SellerShipmentInfoCityInterface);

  model.differentCity = SellerShipmentInfoCityModel(city);

  return model;
};

export interface SellerShipmentInfoCityInterface {
  threshold: string | number;
  belowPrice: string | number;
  reactionTimeDays: string | number;
}

export const SellerShipmentInfoCityModel = function(
  item: SellerShipmentInfoCityInterface
): SellerShipmentInfoCityInterface {
  let model: SellerShipmentInfoCityInterface = <
    SellerShipmentInfoCityInterface
  >{};
  model.threshold = Convert.toNumber(item.threshold);
  model.belowPrice = Convert.toNumber(item.belowPrice);
  model.reactionTimeDays = Convert.toNumber(item.reactionTimeDays);
  return model;
};
