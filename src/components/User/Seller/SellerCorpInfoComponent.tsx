import React, { useEffect, useState } from "react";
import { GeneralComponent } from "../../../api/datalist";
import InputText from "../../Input/Text";
import { handleEvent } from "../../../api/utils";
import { SellerShipmentInfoCityInterface } from "../../../api/User/Seller/shipment";

const SellerShipmentInfoCityComponent: React.FC<
  GeneralComponent<SellerShipmentInfoCityInterface>
> = props => {
  const { onChange, ...rest } = props;
  const [item, setItem] = useState<SellerShipmentInfoCityInterface>(props.item);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);


    useEffect(() => {
        onChange(item)
    }, [item]);
  return (
    <>
      <InputText
        label="Below Price"
        value={item.belowPrice}
        onChange={e => handleEvent(e, setItem, item, "belowPrice")}
      />
      <InputText
        label="Reaction Time Days"
        value={item.reactionTimeDays}
        onChange={e => handleEvent(e, setItem, item, "reactionTimeDays")}
      />
      <InputText
        label="threshold"
        value={item.threshold}
        onChange={e => handleEvent(e, setItem, item, "threshold")}
      />
    </>
  );
};

export default SellerShipmentInfoCityComponent;
