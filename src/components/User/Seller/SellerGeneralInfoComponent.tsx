import React, { useEffect, useState } from "react";
import {GeneralComponent, ItemStatus} from "../../../api/datalist";
import InputText from "../../Input/Text";
import {handleChange, handleEvent} from "../../../api/utils";
import { SellerGeneralInfoInterface } from "../../../api/User/Seller/general";
import CountryRelation from "../../Input/CountryRelation";
import ProvinceRelation from "../../Input/ProvinceRelation";
import CityRelation from "../../Input/CityRelation";
import NeighborhoodRelation from "../../Input/NeighborhoodRelation";
import BooleanInput from "../../Input/BooleanInput";

const SellerGeneralInfoComponent: React.FC<
  GeneralComponent<SellerGeneralInfoInterface>
> = props => {
  const { onChange, ...rest } = props;
  const [item, setItem] = useState<SellerGeneralInfoInterface>(props.item);

  useEffect(() => {
    setItem(props.item);
  }, [props.item]);

  useEffect(() => {
    onChange(item)
  }, [item]);

  return (
    <>
      <InputText
        label="Shop Display Name"
        value={item.shopDisplayName}
        onChange={e => handleEvent(e, setItem, item, "shopDisplayName")}
      />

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
      <InputText
        label="Mobile Phone"
        value={item.mobilePhone}
        onChange={e => handleEvent(e, setItem, item, "mobilePhone")}
      />

        <BooleanInput
            label="Is Vat Obliged"
            value={item.isVatObliged as boolean}
            trueValue={true}
            falseValue={false}
            onChange={e => handleChange(e, setItem, item, "isVatObliged")}
        />
    </>
  );
};

export default SellerGeneralInfoComponent;
