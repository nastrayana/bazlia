import React, { useEffect, useState } from "react";
import { GeneralComponent } from "../../../api/datalist";
import InputText from "../../Input/Text";
import { handleEvent } from "../../../api/utils";
import { SellerIndividualInfoInterface } from "../../../api/User/Seller/individual";

const SellerIndivInfoComponent: React.FC<
  GeneralComponent<SellerIndividualInfoInterface>
> = props => {
  const { onChange, ...rest } = props;
  const [item, setItem] = useState<SellerIndividualInfoInterface>(props.item);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);

    useEffect(() => {
        onChange(item)
    }, [item]);

  return (
    <>
      <InputText
        label="First Name"
        value={item.firstName}
        onChange={e => handleEvent(e, setItem, item, "firstName")}
      />
      <InputText
        label="Last Name"
        value={item.familyName}
        onChange={e => handleEvent(e, setItem, item, "familyName")}
      />
      <InputText
        label="National ID"
        value={item.nationalID}
        onChange={e => handleEvent(e, setItem, item, "nationalID")}
      />
      <InputText
        label="National ID Front URL"
        value={item.nationalIDfrontURL}
        onChange={e => handleEvent(e, setItem, item, "nationalIDfrontURL")}
      />
      <InputText
        label="National ID Back URL"
        value={item.nationalIDbackURL}
        onChange={e => handleEvent(e, setItem, item, "nationalIDbackURL")}
      />
    </>
  );
};

export default SellerIndivInfoComponent;
