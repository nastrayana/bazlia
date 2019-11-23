import {
    Attribute,
    AttributeItem, AttributeObject, AttributeOverrideInterface, AttributeOverrideModel,
    MetaModel, ProductAttributeInterface, ProductAttributeModel
} from '../../api/attribute';
import React, { useEffect, useState } from 'react';
import {Convert, ItemStatus, MainListComponentInterface, Notify} from '../../api/datalist';

import GeneralListComponent from './GeneralListComponent';
import AttributeListModal from "./AttributeListModal";
import AttributeSetListModal from "./AttributeSetListModal";
import {CellProps} from "react-table";
import {func} from "prop-types";
import {handleChange, handleChangeResult} from "../../api/utils";
import {Category, CategoryItem, setCachedObject, useAttribute, useAttributeSet, useItem} from "../../api/category";
import {AttributeSet, AttributeSetItem} from "../../api/attribute-set";
import BooleanInput from "../Input/BooleanInput";
import {HeightProperty} from "csstype";
import {EditableAttributeValueCell, EditableBooleanCell} from "../Common/DataTable/EditableCells";
import {getId} from "../../api/Lib/Item";


interface  ProductAttributeComponentInterface extends MainListComponentInterface<AttributeOverrideInterface, object>{
    value: ProductAttributeInterface[],
    categoryId: string,
    onChange: {(item:ProductAttributeInterface[]):void}
}


const ProductAttributesComponent: React.FC<ProductAttributeComponentInterface> = props => {

    const { onChange, ...rest } = props;

  const {item, setId, setItem, data} = useItem<CategoryItem>(Category, props.categoryId);

  const[value, setValue] = useState<ProductAttributeInterface[]>(props.value);


  const [loaded, setLoaded] = useState<boolean>(false);

  const[cachedAttributeIndex, setCachedAttributeIndex] = useState<{[key:number]:string}>({});
  const[processedAttributes, setProcessedAttributes] = useState<AttributeObject>({});



  const setter = function(index:number, id:keyof ProductAttributeInterface, val:any ){

      const newState = Object.assign({}, processedAttributes );



      let _index = cachedAttributeIndex[index];

      // console.log(index, id, val);
      // console.log( cachedAttributeIndex);
      // console.log( _index);
      newState[_index][id] = val;

      // console.log( newState[index]);


      handleChange()

      setProcessedAttributes(newState);

  };
    const columns = [
        // EditableBooleanCell('Mandatory', 'mandatory', setter),
        // EditableBooleanCell('Variation Allowed', 'variationAllowed', setter),
        EditableAttributeValueCell('Value', 'value', setter),
        {
            Header: 'Value1',
            accessor: 'value',
            // Cell: editable
        },
    ];

    const cacheCategoryAttributes = function(attributesProcessed : AttributeObject){
        let tmpCachedAttributes: AttributeObject = {};
        Object.values(attributesProcessed).map((vl:AttributeItem, k)=>{
            tmpCachedAttributes[getId(vl.id)] = vl;
        })
    }

    const processAttributes = function(attributes : ProductAttributeInterface[], categoryAttributes: AttributeObject){

        let tmpAttributes: AttributeObject = categoryAttributes;


        attributes.map((vl:ProductAttributeInterface)=>{
            if(typeof tmpAttributes[getId(vl.id)] !== 'undefined'){
                let _old:AttributeItem = tmpAttributes[getId(vl.id)];
                tmpAttributes[getId(vl.id)] = {..._old,...vl};
            }
        })

        reIndexAttributes(tmpAttributes);

        return tmpAttributes;
    }

    const reIndexAttributes = function(processed:AttributeObject){
        if(typeof processed !== 'undefined'){
            let tmpIndex:{[key:number]:string} = {};
            Object.values(processed).map((v,k)=>{
                tmpIndex[k] = getId(v.name);
            })
            setCachedAttributeIndex(tmpIndex);
        }
    }

    const handleChange = function(){

        // let ov:ProductAttributeInterface[] = Convert.toArrayObject<ProductAttributeInterface>(ProductAttributeModel, item.data.attributesProcessed);
        let ov:ProductAttributeInterface[] = Convert.toArrayObject<ProductAttributeInterface>(ProductAttributeModel, Object.values(processedAttributes));
        onChange(ov)
    }

    useEffect(()=>{
        if(!loaded && data.loaded){
            setProcessedAttributes(processAttributes(value, item.data.attributesProcessed))
            setLoaded(true);
        }
    },[loaded, value, item, props.categoryId])


    useEffect(()=>{
        // setLoaded(false);
    },[data.loaded])
  useEffect(()=>{
      setLoaded(false);
      setId(props.categoryId)
  },[props.categoryId])

  useEffect(()=>{
      if(!loaded){
          setValue((Convert.toArrayObject(ProductAttributeModel,props.value)))
          setLoaded(true);
      }
  },[props.value])
  useEffect(()=>{
      if(loaded && data.loaded) {
          // handleChange();
      }
  },[processAttributes])

  // useEffect(()=>{
  //     onChange(value);
  // },[value])


  useEffect(()=>{

      if(loaded && data.loaded) {
      }
  },[processAttributes])
  // useEffect(()=>{
  //
  //     // let ov:ProductAttributeInterface[] = Convert.toArrayObject<ProductAttributeInterface>(ProductAttributeModel, item.data.attributesProcessed);
  //     let ov:ProductAttributeInterface[] = Convert.toArrayObject<ProductAttributeInterface>(ProductAttributeModel, Object.values(item.data.attributesProcessed));
  //     onChange(ov)
  // },[item])

      // .filter(function (v, i, d) {
      //     return v.mandatory == true;
      // })
  return (
      <>
        {/*<pre style={{height:"350px"}}>{JSON.stringify(Object.values(item.data.attributesProcessed), null, 2)}</pre>*/}

        <GeneralListComponent
          link={id => `/pim/attribute/${id}`}
          selectable={false}
          title="Attributes"
          columns={columns}
          // items={Object.values(item.data.attributesProcessed)}
          items={Object.values(processedAttributes)}
          // items={value}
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
export default ProductAttributesComponent;
