import { SellerGeneralInfoInterface, SellerGeneralInfoModel } from "./general";
import {
  SellerIndividualInfoInterface,
  SellerIndividualInfoModel
} from "./individual";
import {
  SellerShipmentInfoInterface,
  SellerShipmentInfoModel
} from "./shipment";
import { SellerCorpInfoInterface, SellerCorpInfoModel } from "./corp";

export interface SellerInfoInterface {
  generalInfo: SellerGeneralInfoInterface;
  indivInfo: SellerIndividualInfoInterface;
  corpInfo: SellerCorpInfoInterface;
  shipmentInfo: SellerShipmentInfoInterface;
}
export const SellerInfoModel = function(
  item: SellerInfoInterface
): SellerInfoInterface {
  let model: SellerInfoInterface = <SellerInfoInterface>{};

  if(!item){
    item = model;

  }

  model.generalInfo = SellerGeneralInfoModel(
    typeof item.generalInfo !== "undefined"
      ? item.generalInfo
      : ({} as SellerGeneralInfoInterface)
  );
  model.indivInfo = SellerIndividualInfoModel(
    typeof item.indivInfo !== "undefined"
      ? item.indivInfo
      : ({} as SellerIndividualInfoInterface)
  );
  model.shipmentInfo = SellerShipmentInfoModel(
    typeof item.shipmentInfo !== "undefined"
      ? item.shipmentInfo
      : ({} as SellerShipmentInfoInterface)
  );
  model.corpInfo = SellerCorpInfoModel(
    typeof item.corpInfo !== "undefined"
      ? item.corpInfo
      : ({} as SellerCorpInfoInterface)
  );
  return model;
};
