import React, { useEffect, useState } from "react";
import { GeneralComponent } from "../../../api/datalist";
import InputText from "../../Input/Text";
import {handleChange, handleEvent} from "../../../api/utils";
import { SellerShipmentInfoCityInterface } from "../../../api/User/Seller/shipment";
import {SellerCorpInfoInterface} from "../../../api/User/Seller/corp";
import {SellerReturnInfoInterface} from "../../../api/User/Seller/returnInfo";
import CountryRelation from "../../Input/CountryRelation";
import ProvinceRelation from "../../Input/ProvinceRelation";
import CityRelation from "../../Input/CityRelation";
import NeighborhoodRelation from "../../Input/NeighborhoodRelation";

const SellerReturnInfoComponent: React.FC<
  GeneralComponent<SellerReturnInfoInterface>
> = props => {
  const { onChange, ...rest } = props;
  const [item, setItem] = useState<SellerReturnInfoInterface>(props.item);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);


    useEffect(() => {
        onChange(item)
    }, [item]);
  return (
    <>

        <CountryRelation value={item.country} onChange={e => handleChange(e, setItem, item, 'country')} label="Country" />

        <ProvinceRelation value={item.province} country={item.country} onChange={e => handleChange(e, setItem, item, 'province')} label="Province" />

        <CityRelation value={item.city} province={item.province} onChange={e => handleChange(e, setItem, item, 'city')} label="City" />

        <NeighborhoodRelation value={item.neighborhood} city={item.city} onChange={e => handleChange(e, setItem, item, 'neighborhood')} label="Neighborhood" />

        <InputText
        label="Postal Address"
        value={item.postalAddress}
        onChange={e => handleEvent(e, setItem, item, "postalAddress")}
      />
      <InputText
        label="Postal Code"
        value={item.postalCode}
        onChange={e => handleEvent(e, setItem, item, "postalCode")}
      />
    </>
  );
};

export default SellerReturnInfoComponent;
