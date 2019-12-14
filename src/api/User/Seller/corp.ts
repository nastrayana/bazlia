import { Convert } from "../../datalist";

export interface SellerCorpInfoInterface {
  companyRegisteredName: string;
  companyRegistrationNumber: string;
  companyRationalID: string;
  tradeNumber: string;
}
export const SellerCorpInfoModel = function(
  item: SellerCorpInfoInterface
): SellerCorpInfoInterface {
  let model: SellerCorpInfoInterface = <SellerCorpInfoInterface>{};
  model.companyRegisteredName = Convert.toString(item.companyRegisteredName);
  model.companyRegistrationNumber = Convert.toString(
    item.companyRegistrationNumber
  );
  model.companyRationalID = Convert.toString(item.companyRationalID);
  model.tradeNumber = Convert.toString(item.tradeNumber);
  return model;
};
