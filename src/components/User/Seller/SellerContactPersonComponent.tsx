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
        label="Email"
        value={item.email}
        onChange={e => handleEvent(e, setItem, item, "email")}
      />
      <InputText
        label="First Name"
        value={item.firstName}
        onChange={e => handleEvent(e, setItem, item, "firstName")}
      />
      <InputText
        label="Family Name"
        value={item.familyName}
        onChange={e => handleEvent(e, setItem, item, "familyName")}
      />
      <InputText
        label="Phone Number"
        value={item.mobilePhone}
        onChange={e => handleEvent(e, setItem, item, "mobilePhone")}
      />
    </>
  );
};

export default SellerContactPersonComponent;
