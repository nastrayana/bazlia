import React, { InputHTMLAttributes, useEffect, useState } from "react";
import {
  Convert,
  LanguagesKey,
  ModalSingleSelectListInterface,
  MultiLingualText
} from "../../api/datalist";
import { Data } from "../../api/Lib/Item";
import { RelationInputHTMLAttributes } from "./InputHTMLAttributes";
import {
  Attribute,
  AttributeInterface,
  AttributeModel,
  AttributeType
} from "../../api/attribute";
import { Category, CategoryItem, useItem } from "../../api/category";
import { handleChange, handleEvent } from "../../api/utils";
import RelationSelect, { RelationSelectInput } from "./Elemenet/RelationSelect";
import MultiLingualTextBox from "./MultiLingualTextBox";
import MultiLingualSelect from "./Elemenet/MultiLingualSelect";
import { Button, Modal } from "react-bootstrap";
import FormValue from "../Common/Form/Generator/FormValue";
import {
  ProductVariationAttributeObject,
  ProductVariationAttributeObjectModel,
  ProductVariationInterface,
  ProductVariationPayloadInterface,
  ProductVariationPayloadModel
} from "../../api/Product/variation";

export interface ProductVariationProps
  extends Omit<
    ModalSingleSelectListInterface<ProductVariationInterface, object>,
    "onSelect"
  > {
  status?: "success" | "danger" | "warning";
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
  onSelect: { (item: ProductVariationPayloadInterface): void };
}
let a: ProductVariationProps;
// a.

const DropDown: React.FC<{
  value: MultiLingualText;
  attribute: AttributeInterface;
  label?: string;
  onChange: { (item: MultiLingualText): void };
}> = props => {
  const onChange = props.onChange;
  const [value, setValue] = React.useState<MultiLingualText>(props.value);
  const [attribute, setAttribute] = React.useState<AttributeInterface>(
    props.attribute
  );

  const label = typeof props.label !== "undefined" ? props.label : "";

  const onChangeDropDown = (e: any) => {
    setValue(e);
    onChange(e);
  };

  useEffect(() => {
    setAttribute(props.attribute);
  }, [props.attribute, props.attribute.options]);

  return (
    <>
      {attribute &&
        (attribute.attrType == AttributeType.list ||
          attribute.attrType == AttributeType.listMulti) && (
          <MultiLingualSelect
            className="form-control"
            label={label}
            options={attribute.options}
            value={value}
            onChange={(e: any) => {
              // setValue(e.target.value);
              // console.log(e);

              onChangeDropDown(e);
            }}
            multiple={false}
          />
        )}
      {(attribute.attrType == AttributeType.textBox ||
        attribute.attrType == AttributeType.number) && (
        <MultiLingualTextBox label={label} value={value} onChange={setValue} />
      )}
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
  );
};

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

  const { item, setId, setLoaded, setItem } = useItem<CategoryItem>(
    Category,
    props.categoryId,
    true
  );

  const [value, setValue] = useState<ProductVariationPayloadInterface>(
    ProductVariationPayloadModel(props.value)
  );

  const [attributes, setAttributes] = useState<AttributeInterface[]>(
    Convert.toArrayObject(AttributeModel, [])
  );

  const [hasError, setHasError] = useState(false);

  const [showModal, setShowModal] = useState<boolean>(props.show);
  useEffect(() => {
    setShowModal(props.show);
  }, [props.show]);

  useEffect(() => {
    setId(props.categoryId as string);
  }, [props.categoryId, setId]);

  // useEffect(()=>{
  //     model = props.value
  // },[props.categoryId])

  let model: AttributeInterface[] = attributes;

  useEffect(() => {
    model = attributes;
  }, [attributes]);

  return (
    <Modal show={showModal} onHide={() => onShow(false)} size={"xl"}>
      <Modal.Header closeButton>
        <Modal.Title>Add Existing Attributes</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <h3>Add Variation</h3>
        <p>Please fill the required fields. Key and Name are required.</p>
        <Button
          variant="primary"
          onClick={(e: any) => {
            let allItems: AttributeInterface[] = item.data.attributes.filter(
              function(v: any, i) {
                return v.variationAllowed;
              }
            );

            if (allItems.length) {
              let newItem: ProductVariationAttributeObject = ProductVariationAttributeObjectModel(
                allItems[0]
              );
              let newAttribute: AttributeInterface = AttributeModel(
                allItems[0]
              );
              setValue({
                ...value,
                ...{ attributes: value.attributes.concat([newItem]) }
              });
              model.push(newAttribute);
              setAttributes(model);
            }
          }}
        >
          <i className="fa fa-plus" /> Add Attribute
        </Button>

        <hr />

        {/*<pre>{JSON.stringify(Object.values(item.data.attributesProcessed),null,2)}</pre>*/}

        {attributes.map((attr, index) => (
          <div key={index}>
            <RelationSelectInput
              multiple={false}
              label="Attribute"
              // options={item.data.attributes}
              options={
                item.data.attributes.filter(function(v: any, i) {
                  return v.variationAllowed;
                }) as AttributeInterface[]
              }
              value=""
              onChange={(e: AttributeInterface) => {
                handleChange(e, setAttributes, attributes, index);
                // setAttributes(model);
                // .attributes[index] = ProductVariationAttributeObjectModel(e);
                // setValue(model);
                // model[index] = e;
                // setAttributes(model);
              }}
              optionKey="_id"
              optionValue="name"
            />
            <FormValue
              options={attr.options}
              value={attr.value}
              onChangeValues={e => {
                handleChange(e, setAttributes, attributes, index, "value");
                // model[index].value = e
              }}
              type={attr.attrType}
              label={attr.name}
            />
            {/*<pre>{JSON.stringify(attr)}</pre>*/}
          </div>
        ))}
        <div className={"form-group row"}>
          <label className="col-sm-2 col-sm-2 col-form-label"></label>
          <div className="col-sm-10"></div>
        </div>

        {/*<pre>{JSON.stringify(value)}</pre>*/}
        {/*<pre>{JSON.stringify(attributes)}</pre>*/}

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
          value={value.title}
          placeholder="Title"
          onChange={e => handleChange(e, setValue, value, "title")}
          // onChange={e => value.title = Convert.toMLText(e)}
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

        {/*<PriceInput value={model.price} onChange={e => model.price = e} label="Price" />*/}

        {/*<p>*/}
        {/*    <button className="btn btn-primary mr-1" onClick={e=>onChange(value)}>*/}
        {/*        <i className="fa fa-plus" /> <span>Add Variation</span>*/}
        {/*    </button>*/}
        {/*</p>*/}
        {/*<ProductVariationList onChange={e=>{}} value={item.variation} />*/}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={(e: any) => onShow(false)}>
          Close
        </Button>
        <Button
          variant="primary"
          onClick={(e: any) => {
            // setValue(model)
            let md: ProductVariationPayloadInterface = {} as ProductVariationPayloadInterface;

            md.attributes = Convert.toArrayObject<
              ProductVariationAttributeObject,
              AttributeInterface
            >(ProductVariationAttributeObjectModel, attributes);

            md.title = value.title;

            setValue(md);

            onSelect(md);

            onShow(false);
          }}
        >
          Select
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

ProductVariationModal.defaultProps = {};

export default ProductVariationModal;
