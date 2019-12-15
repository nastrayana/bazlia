import React, { useEffect, useState } from "react";
import { GeneralComponent } from "../../../api/datalist";
import InputText from "../../Input/Text";
import { handleEvent } from "../../../api/utils";
import { SellerShipmentInfoCityInterface } from "../../../api/User/Seller/shipment";
import {SellerCorpInfoInterface} from "../../../api/User/Seller/corp";
import {SellerReturnInfoInterface} from "../../../api/User/Seller/returnInfo";
import {SellerContactPersonInterface} from "../../../api/User/Seller/contactPerson";
import {SellerFinanceDataInterface} from "../../../api/User/Seller/financeInfo";

const SellerFinanceDataComponent: React.FC<
  GeneralComponent<SellerFinanceDataInterface>
> = props => {
  const { onChange, ...rest } = props;
  const [item, setItem] = useState<SellerFinanceDataInterface>(props.item);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);


    useEffect(() => {
        onChange(item)
    }, [item]);
  return (
    <>
      <InputText
        label="Iban"
        value={item.iban}
        onChange={e => handleEvent(e, setItem, item, "iban")}
      />
      <InputText
          label="Account Holder First Name"
        value={item.accountHolderFirstName}
        onChange={e => handleEvent(e, setItem, item, "accountHolderFirstName")}
      />
      <InputText
        label="Account Holder Family Name"
        value={item.accountHolderFamilyName}
        onChange={e => handleEvent(e, setItem, item, "accountHolderFamilyName")}
      />
    </>
  );
};

export default SellerFinanceDataComponent;
