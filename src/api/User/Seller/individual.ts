import { Convert } from "../../datalist";

export interface SellerIndividualInfoInterface {
  firstName: string;
  familyName: string;
  nationalID: string;
  nationalIDfrontURL: string;
  nationalIDbackURL: string;
}
export const SellerIndividualInfoModel = function(
  item: SellerIndividualInfoInterface
): SellerIndividualInfoInterface {
  let model: SellerIndividualInfoInterface = <SellerIndividualInfoInterface>{};
  model.firstName = Convert.toString(item.firstName);
  model.familyName = Convert.toString(item.familyName);
  model.nationalID = Convert.toString(item.nationalID);
  model.nationalIDfrontURL = Convert.toString(item.nationalIDfrontURL);
  model.nationalIDbackURL = Convert.toString(item.nationalIDbackURL);
  return model;
};
