import React, { useEffect, useState } from "react";
import { GeneralComponent } from "../../../api/datalist";
import SellerShipmentInfoCityComponent from "./SellerShipmentInfoCityComponent";
import { SellerShipmentInfoInterface } from "../../../api/User/Seller/shipment";
import {handleChange, handleEvent} from "../../../api/utils";
import InputText from "../../Input/Text";

const SellerShipmentInfoComponent: React.FC<
  GeneralComponent<SellerShipmentInfoInterface>
> = props => {
  const { onChange, ...rest } = props;

  const [item, setItem] = useState<SellerShipmentInfoInterface>(props.item);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);

    useEffect(() => {
        onChange(item)
    }, [item]);

  return (
    <>
      <h4>Different City</h4>
      <SellerShipmentInfoCityComponent
        loaded={true}
        errors={[]}
        item={item.differentCity}
        onChange={e => handleChange(e, setItem, item, "differentCity")}
      />
      <SellerShipmentInfoCityComponent
        loaded={true}
        errors={[]}
        item={item.sameCity}
        onChange={e => handleChange(e, setItem, item, "sameCity")}
      />
    </>
  );
};

export default SellerShipmentInfoComponent;
