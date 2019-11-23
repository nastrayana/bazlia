import React, {InputHTMLAttributes, useEffect, useState} from 'react';
import {Convert, LanguagesKey, ModalSingleSelectListInterface, MultiLingualText} from '../../api/datalist';
import {Data} from '../../api/Lib/Item';
import {RelationInputHTMLAttributes} from './InputHTMLAttributes';
import {
    Attribute,
    AttributeItem,
    AttributeType,
    LegacyProductVariationInterface,
    LegacyProductVariationModel
} from '../../api/attribute';
import {Category, CategoryItem, useItem} from "../../api/category";
import {handleChange, handleEvent} from "../../api/utils";
import RelationSelect, {RelationSelectInput} from "./Elemenet/RelationSelect";
import InputText from "./Text";
import MultiLingualTextBox from "./MultiLingualTextBox";
import {PriceInput} from "./Elemenet/Price";
import SingleLangTextBox from "./Elemenet/SingleLangTextBox";
import {ProductVariation, ProductVariationInterface} from "../../api/product";
import MultiLingualSelect from "./Elemenet/MultiLingualSelect";
import {AttributeProps} from "./AttributeForm";
import {Button, Modal} from "react-bootstrap";
import {AttributeSetItem} from "../../api/attribute-set";

export interface ProductVariationProps extends Omit<ModalSingleSelectListInterface<ProductVariationInterface, object>, 'onSelect'> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  categoryId: string;
  value: ProductVariationInterface;
  // attributes: ProductAttributeInterface[];
  onChange: { (item: ProductVariationInterface): void };
  key?: number;
    onSelect: { (item: ProductVariationInterface): void }
}
let a:ProductVariationProps;
// a.

const DropDown: React.FC<{value:MultiLingualText,attribute:AttributeItem,label?:string,onChange: { (item: MultiLingualText): void }}> = props=>{

    const onChange = props.onChange;
    const [value, setValue] = React.useState<MultiLingualText>(props.value)
    const [attribute, setAttribute] = React.useState<AttributeItem>(props.attribute)

    const label = typeof props.label !== 'undefined' ? props.label : '';


    const onChangeDropDown = (e: any) => {
        setValue(e)
        onChange(e);
    }

    useEffect(()=>{
        setAttribute(props.attribute)
    },[props.attribute, props.attribute.options])

    return <>
        {attribute && (attribute.attrType == AttributeType.dropDown || attribute.attrType == AttributeType.dropDownMulti) &&
        <MultiLingualSelect className="form-control" label={label} options={attribute.options} value={value} onChange={(e: any) => {
            // setValue(e.target.value);
            // console.log(e);

            onChangeDropDown(e);
        }} multiple={false}
        />
        }
        {(attribute.attrType == AttributeType.textBox || attribute.attrType == AttributeType.number) &&
        <MultiLingualTextBox label={label} value={value} onChange={setValue} />
        }
        {/*<pre>{JSON.stringify(attribute, null, 2)}</pre>**/}
    {/*    */}
    {/*    case AttributeType.textBox:*/}
    {/*    case AttributeType.number:*/}
    {/*        return (*/}
    {/*            <MultiLingualTextBox value={value} onChange={setValue} />*/}
    {/*        )*/}

    {/*    default:*/}
    {/*        return <div>{JSON.stringify(attribute.attrType, null, 2)}</div>*/}
    {/*})*/}
        </>
}

const ProductVariationModal: React.FC<ProductVariationProps> = props => {
  const {
    status,
    iconName,
    onChange,
    onSelect,
    message,
    label,
    required,
    example,
      onShow,

    // modal,
    // entity,
    ...rest
  } = props;


  const {item, setId, setLoaded, setItem} = useItem<CategoryItem>(Category, props.categoryId);

  const [value, setValue] = useState<ProductVariationInterface>( ProductVariation(props.value));
  const [attribute, setAttribute] = useState<AttributeItem>({} as AttributeItem);

  const [attribute1, setAttribute2] = useState<AttributeItem>({} as AttributeItem);
  const [attributeValue, setAttributeValue] = useState<MultiLingualText>({} as MultiLingualText);
  const [categoryId, setCategoryId] = useState(props.categoryId);

  const [hasError, setHasError] = useState(false);

  const [showModal, setShowModal] = useState<boolean>(props.show);
    useEffect(()=>{
        setShowModal(props.show)
    },[props.show])


  useEffect(()=>{
    setId(props.categoryId as string)
  },[props.categoryId])

  // useEffect(()=>{
  //     model = props.value
  // },[props.categoryId])

    let model: ProductVariationInterface = ProductVariation({} as ProductVariationInterface);
  useEffect(()=>{
      model = ProductVariation(value)
      console.log(model)
  },[value])

  return (<Modal show={showModal} onHide={()=>onShow(false)} size={'xl'}>

      <Modal.Header closeButton>
          <Modal.Title>Add Existing Attributes</Modal.Title>
      </Modal.Header>
      <Modal.Body>

          <Button
              variant="primary"
              onClick={
                  (e:any) => {
                      console.log(model)
                      setValue(model);
                      model.mergeAttributes.push(Attribute.mapper({}));
                      setValue(model);
                      console.log(value)
                  }
              }
          >
              Select
          </Button>


          {/*<pre>{JSON.stringify(Object.values(item.data.attributesProcessed),null,2)}</pre>*/}

          {value.mergeAttributes.map((attr,index)=>
              <div key={index}>
                  <RelationSelectInput multiple={false}
                                       label="Primary Attribute"
                                       options={Object.values(item.data.attributesProcessed).filter(function (v: any, i) {
                                               return v.variationAllowed == true;
                                           })as AttributeItem[]}
                                       value=""
                                       onChange={
                                           (e:AttributeItem) => {
                                               setValue(model);
                                               model.mergeAttributes[index] = e;
                                               setValue(model);
                                           }
                                       }
                                       optionKey="_id"
                                       optionValue="name"/>


                  <div className={'form-group row ' + (hasError === true ? ' has-error' : '')}>
                      <label className="col-sm-2 col-sm-2 col-form-label" />
                      <div className="col-sm-10">
                          <div className="input-group m-b">
                              {/*<DropDown attribute={attribute} value={attributeValue} label="Primary Attribute" onChange={e => handleChange(e, setAttribute, attribute, 'value')} />*/}
                              <DropDown attribute={attr} value={attr.value} label="Primary Attribute" onChange={(e) => {
                                  console.log(e)
                                  model.mergeAttributes[index]['value']=e
                                  console.log(model.mergeAttributes[index]['value'])
                              }} />
                          </div>
                      </div>
                  </div>
              </div>
          )}

          {/*<RelationSelectInput multiple={false}*/}
          {/*                     label="Secondary Attribute"*/}
          {/*                     options={Object.values(item.data.attributesProcessed)}*/}
          {/*                     value=""*/}
          {/*                     onChange={(e:AttributeItem)=>{*/}
          {/*                         // value.mergeWith.attributeId*/}

          {/*                     }}*/}
          {/*                     optionKey="_id"*/}
          {/*                     optionValue="name" />*/}



          <MultiLingualTextBox
              label="Title"
              value={model.title}
              placeholder="Title"
              onChange={e => model.title = Convert.toMLText(e)}
          />
          {/*<InputText*/}
          {/*    label="Value"*/}
          {/*    placeholder="Value"*/}
          {/*    value={value.}*/}
          {/*    onChange={*/}
          {/*        e => handleEvent(e, setValue, value, 'value')*/}
          {/*        // e=> setItem(setPartialState(item, "name", e.target.value))*/}
          {/*    }*/}
          {/*/>*/}

          <PriceInput value={model.price} onChange={e => model.price = e} label="Price" />

          {/*<p>*/}
          {/*    <button className="btn btn-primary mr-1" onClick={e=>onChange(value)}>*/}
          {/*        <i className="fa fa-plus" /> <span>Add Variation</span>*/}
          {/*    </button>*/}
          {/*</p>*/}
          {/*<ProductVariationList onChange={e=>{}} value={item.variation} />*/}
      </Modal.Body>
      <Modal.Footer>
          <Button variant="secondary" onClick={(e:any) => onShow(false)}>
              Close
          </Button>
          <Button
              variant="primary"
              onClick={
                  (e:any) => {
                      setValue(model)
                      onSelect(model);
                      onShow(false);
                  }
              }
          >
              Select
          </Button>
      </Modal.Footer>
  </Modal>
  )
};

ProductVariationModal.defaultProps = {};

export default ProductVariationModal;
