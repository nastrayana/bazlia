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
import {SellerReturnInfoInterface, SellerReturnInfoModel} from "./returnInfo";
import {SellerFinanceDataInterface, SellerFinanceDataModel} from "./financeInfo";
import {SellerContactPersonInterface, SellerContactPersonModel} from "./contactPerson";

export interface SellerInfoInterface {
  generalInfo: SellerGeneralInfoInterface;
  indivInfo: SellerIndividualInfoInterface;
  corpInfo: SellerCorpInfoInterface;
  shipmentInfo: SellerShipmentInfoInterface;

  returnInfo: SellerReturnInfoInterface;
  financeData: SellerFinanceDataInterface;
  contactPerson: SellerContactPersonInterface;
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
  model.financeData = SellerFinanceDataModel(
    typeof item.financeData !== "undefined"
      ? item.financeData
      : ({} as SellerFinanceDataInterface)
  );
  model.returnInfo = SellerReturnInfoModel(
    typeof item.returnInfo !== "undefined"
      ? item.returnInfo
      : ({} as SellerReturnInfoInterface)
  );
  model.contactPerson = SellerContactPersonModel(
    typeof item.contactPerson !== "undefined"
      ? item.contactPerson
      : ({} as SellerContactPersonInterface)
  );
  return model;
};
