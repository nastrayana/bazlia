import React, { useEffect, useState } from "react";
import { GeneralComponent } from "../../../api/datalist";
import InputText from "../../Input/Text";
import { handleEvent } from "../../../api/utils";
import { SellerGeneralInfoInterface } from "../../../api/User/Seller/general";

const SellerGeneralInfoComponent: React.FC<
  GeneralComponent<SellerGeneralInfoInterface>
> = props => {
  const { onChange, ...rest } = props;
  const [item, setItem] = useState<SellerGeneralInfoInterface>(props.item);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);

  return (
    <>
      <InputText
        label="Shop Display Name"
        value={item.shopDisplayName}
        onChange={e => handleEvent(e, setItem, item, "shopDisplayName")}
      />
      <InputText
        label="Type"
        value={item.type}
        onChange={e => handleEvent(e, setItem, item, "type")}
      />
      <InputText
        label="Email"
        value={item.email}
        onChange={e => handleEvent(e, setItem, item, "email")}
      />
    </>
  );
};

export default SellerGeneralInfoComponent;
