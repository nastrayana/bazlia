import React, { useEffect, useState } from 'react';
import {MainListComponentInterface, Notify} from '../../api/datalist';

import GeneralListComponent from './GeneralListComponent';
import AttributeListModal from "./AttributeListModal";
import AttributeSetListModal from "./AttributeSetListModal";
import {CellProps} from "react-table";
import {func} from "prop-types";
import {handleChange, handleChangeResult} from "../../api/utils";
import {
    CategoryAttributeSetInterface,
    CategoryAttributeSetItem,
    useAttribute,
    useAttributeSet,
    useItem
} from "../../api/category";
import {AttributeSet, AttributeSetItem} from "../../api/attribute-set";
import CategoryAttributeListComponent from "./AttributeOverridesComponent";


interface  CategoryAttributeListArrayComponentInterface extends MainListComponentInterface<CategoryAttributeSetInterface, object>{
  value: CategoryAttributeSetItem[]
}

const CategoryAttributeListArrayComponent: React.FC<CategoryAttributeListArrayComponentInterface> = props => {
  const { ...rest } = props;


    // item.data.attributes
  const [values, setValue] = useState(props.value);

  const [attributeSetModal, setAttributeSetModal] = useState(false);

  const {item, setId, setLoaded, setItem} = useItem<AttributeSetItem>(AttributeSet);

  const setter = function(index:any, id:any, val:any ){
      Notify.Success(index+ val+id);
      if(val){
          handleChangeResult('data.attributes', val, setItem, item, id, index )
      }
  };



  const onAttributeAdd = function (id : string) {
      // setValue([CategoryAttributeSetModel({attributeSetId:id, attributesOverride:[]} as any)]);
  }



  const [items, setItems] = useState(typeof props.items !== 'undefined' ? props.items : []);

  return (
      <>

        <div className="mb-2">
          <button className="btn btn-primary mr-1" onClick={e => {setAttributeSetModal(true)}}>
            <i className="fa fa-plus" /> <span>Add</span>
          </button>
        </div>
        <br/>
          {/*{value.attributesOverride.map(attribute=>*/}

          {/*    <CategoryAttributeListComponent value={attribute} errors={[]} loaded={true} />*/}
          {/*)}*/}

        <AttributeSetListModal
            show={attributeSetModal}
            onShow={setAttributeSetModal}
            loaded={true}
            onSelect={e => {
                setLoaded(false);
                setId(e as string);

            }}
            errors={null}
        />
    </>
  );
};
export default CategoryAttributeListArrayComponent;
