import {
    Attribute,
    AttributeItem, AttributeOverrideInterface, AttributeOverrideModel,
    MetaModel
} from '../../api/attribute';
import React, { useEffect, useState } from 'react';
import {MainListComponentInterface, Notify} from '../../api/datalist';

import GeneralListComponent from './GeneralListComponent';
import AttributeListModal from "./AttributeListModal";
import AttributeSetListModal from "./AttributeSetListModal";
import {CellProps} from "react-table";
import {func} from "prop-types";
import {handleChange, handleChangeResult} from "../../api/utils";
import {useAttribute, useAttributeSet, useItem} from "../../api/category";
import {AttributeSet, AttributeSetItem} from "../../api/attribute-set";




const AttributeOverrideComponent: React.FC<AttributeItem> = props => {



  return (
      <>
        {/*<GeneralListComponent*/}
        {/*  link={id => `/pim/attribute/${id}`}*/}
        {/*  selectable={false}*/}
        {/*  title="Attributes"*/}
        {/*  columns={columns}*/}
        {/*  items={item.data.attributes}*/}
        {/*  errors={null}*/}
        {/*  loaded={true}*/}
        {/*  btnDelete={true}*/}
        {/*  meta={MetaModel({} as any)}*/}

        {/*/>*/}
    </>
  );
};
export default AttributeOverrideComponent;
