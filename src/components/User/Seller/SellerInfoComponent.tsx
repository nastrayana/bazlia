import React, { useEffect, useState } from "react";
import { GeneralComponent } from "../../../api/datalist";
import SellerGeneralInfoComponent from "./SellerGeneralInfoComponent";
import SellerIndivInfoComponent from "./SellerIndivInfoComponent";
import SellerShipmentInfoComponent from "./SellerShipmentInfoComponent";
import { SellerInfoInterface } from "../../../api/User/Seller/seller";

const SellerInfoComponent: React.FC<
  GeneralComponent<SellerInfoInterface>
> = props => {
  const { onChange, ...rest } = props;
  const [item, setItem] = useState<SellerInfoInterface>(props.item);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);

  return (
    <>
      {/*<Tabs activeKey='basic' id={'category'} variant={"pills"} >*/}
      {/*  <Tab eventKey="basic" title="Basic" >*/}
      {/*  </Tab>*/}
      {/*</Tabs>*/}
      <hr />
      <h3>General Info</h3>
      <SellerGeneralInfoComponent
        onChange={e => {}}
        loaded={true}
        errors={[]}
        item={item.generalInfo}
      />
      <hr />
      <h3>Individual Info</h3>
      <SellerIndivInfoComponent
        onChange={e => {}}
        loaded={true}
        errors={[]}
        item={item.indivInfo}
      />
      <hr />
      <h3>Shipment Info</h3>
      <SellerShipmentInfoComponent
        onChange={e => {}}
        loaded={true}
        errors={[]}
        item={item.shipmentInfo}
      />
    </>
  );
};

export default SellerInfoComponent;
