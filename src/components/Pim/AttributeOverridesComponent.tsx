import {
    Attribute,
    AttributeItem, AttributeOverrideInterface, AttributeOverrideModel,
    MetaModel
} from '../../api/attribute';
import React, { useEffect, useState } from 'react';
import {Convert, ItemStatus, MainListComponentInterface, Notify} from '../../api/datalist';

import GeneralListComponent from './GeneralListComponent';
import AttributeListModal from "./AttributeListModal";
import AttributeSetListModal from "./AttributeSetListModal";
import {CellProps} from "react-table";
import {func} from "prop-types";
import {handleChange, handleChangeResult} from "../../api/utils";
import {useAttribute, useAttributeSet, useItem} from "../../api/category";
import {AttributeSet, AttributeSetItem} from "../../api/attribute-set";
import BooleanInput from "../Input/BooleanInput";
import {HeightProperty} from "csstype";
import {EditableBooleanCell} from "../Common/DataTable/EditableCells";


interface  AttributeOverridesComponentInterface extends MainListComponentInterface<AttributeOverrideInterface, object>{
    value: AttributeOverrideInterface[],
    attributeSet: string,
    onChange: {(item:AttributeOverrideInterface[]):void}
}
// const EditableCell = ({
//     cell: { value: initialValue },
//     row: { index },
//     column: { id },
//     updateMyData, // This is a custom function that we supplied to our table instance
// })

const AttributeOverridesComponent: React.FC<AttributeOverridesComponentInterface> = props => {
  const { onChange, ...rest } = props;

    // item.data.attributes
  const [value, setValue] = useState(props.value);

  const {item, setId, setLoaded, setItem} = useItem<AttributeSetItem>(AttributeSet, props.attributeSet);

  const setter = function(index:any, id:any, val:any ){

      const newState = Object.assign({}, item as any);

      newState.data.attributes[index][id] = val as any;

      setItem(newState);

  };
  const columns = [
      EditableBooleanCell('Mandatory', 'mandatory', setter),
      EditableBooleanCell('Variation Allowed', 'variationAllowed', setter),
    // {
    //   Header: 'Key',
    //   accessor: 'attributeSetId',
    //   Cell: editable
    // },
  ];

  useEffect(()=>{
      setId(props.attributeSet)
  },[props.attributeSet])

  useEffect(()=>{

      let ov:AttributeOverrideInterface[] = Convert.toArrayObject<AttributeOverrideInterface>(AttributeOverrideModel, item.data.attributes);
      onChange(ov)
  },[item])

  return (
      <>
        <GeneralListComponent
          link={id => `/pim/attribute/${id}`}
          selectable={false}
          title="Attributes"
          columns={columns}
          items={item.data.attributes}
          nameField="nameTranslations"
          errors={null}
          loaded={true}
          btnDelete={false}
          meta={MetaModel({} as any)}
          pagination={false}
          header={false}

        />
    </>
  );
};
export default AttributeOverridesComponent;
