import React, { useEffect, useState } from "react";
import { GeneralComponent } from "../../../api/datalist";
import SellerShipmentInfoCityComponent from "./SellerShipmentInfoCityComponent";
import { SellerShipmentInfoInterface } from "../../../api/User/Seller/shipment";

const SellerShipmentInfoComponent: React.FC<
  GeneralComponent<SellerShipmentInfoInterface>
> = props => {
  const { onChange, ...rest } = props;

  const [item, setItem] = useState<SellerShipmentInfoInterface>(props.item);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);

  return (
    <>
      <h4>Different City</h4>
      <SellerShipmentInfoCityComponent
        loaded={true}
        errors={[]}
        item={item.differentCity}
        onChange={e => {}}
      />
      <SellerShipmentInfoCityComponent
        loaded={true}
        errors={[]}
        item={item.sameCity}
        onChange={e => {}}
      />
    </>
  );
};

export default SellerShipmentInfoComponent;
