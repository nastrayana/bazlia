import React, { useEffect, useState } from "react";
import { GeneralComponent } from "../../../api/datalist";
import InputText from "../../Input/Text";
import { handleEvent } from "../../../api/utils";
import { SellerShipmentInfoCityInterface } from "../../../api/User/Seller/shipment";
import {SellerCorpInfoInterface} from "../../../api/User/Seller/corp";
import {SellerReturnInfoInterface} from "../../../api/User/Seller/returnInfo";
import {SellerContactPersonInterface} from "../../../api/User/Seller/contactPerson";

const SellerContactPersonComponent: React.FC<
  GeneralComponent<SellerContactPersonInterface>
> = props => {
  const { onChange, ...rest } = props;
  const [item, setItem] = useState<SellerContactPersonInterface>(props.item);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);


    useEffect(() => {
        onChange(item)
    }, [item]);
  return (
    <>
      <InputText
        label="Company Rational ID"
        value={item.companyRationalID}
        onChange={e => handleEvent(e, setItem, item, "companyRationalID")}
      />
      <InputText
        label="Company Registered Name"
        value={item.companyRegisteredName}
        onChange={e => handleEvent(e, setItem, item, "companyRegisteredName")}
      />
      <InputText
        label="Company Registration Number"
        value={item.companyRegistrationNumber}
        onChange={e => handleEvent(e, setItem, item, "companyRegistrationNumber")}
      />
      <InputText
        label="Trade Number"
        value={item.tradeNumber}
        onChange={e => handleEvent(e, setItem, item, "tradeNumber")}
      />
    </>
  );
};

export default SellerContactPersonComponent;
