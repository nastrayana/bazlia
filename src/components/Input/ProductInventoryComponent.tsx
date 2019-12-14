import React, { useEffect, useState } from "react";
import { Data, DataItem, getId, ItemManager } from "../../api/Lib/Item";
import { RelationInputHTMLAttributes } from "./InputHTMLAttributes";
import { AttributeInterface } from "../../api/attribute";
import {
  Category,
  CategoryItem,
  useItem,
  useRelation
} from "../../api/category";
import RelationSelect from "./Elemenet/RelationSelect";
import { InventorySourceInterface } from "../../api/inventory";

export interface ProductVariationProps
  extends RelationInputHTMLAttributes<Data> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  categoryId: string;
  value: InventorySourceInterface;
  // attributes: ProductAttributeInterface[];
  onChange: { (item: Data): void };
  key?: number;
}

const ProductInventoryComponent: React.FC<ProductVariationProps> = props => {
  const {
    status,
    iconName,
    onChange,
    // onDelete,
    message,
    label,
    required,
    example,
    // modal,
    // entity,
    ...rest
  } = props;

  const { item, setId, setLoaded, setItem } = useItem<CategoryItem>(
    Category,
    props.categoryId,
    true
  );

  const [value, setValue] = useState(props.value);
  // const [attributes, setAttributes] = useState(props.attributes);
  const [categoryId, setCategoryId] = useState(props.categoryId);

  const [hasError, setHasError] = useState(false);

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setId(props.categoryId as string);
  }, [props.categoryId, setId]);
  // useEffect(()=>{
  //   setId(value.id as string)
  //   onChange(value)
  // },[value])

  const [primaryAttribute, setPrimaryAttribute] = useState<
    AttributeInterface
  >();
  const [secondaryAttribute, setSecondaryAttribute] = useState<
    AttributeInterface
  >();

  return (
    <>
      <p>
        <button className="btn btn-primary mr-1" onClick={e => {}}>
          <i className="fa fa-plus" /> <span>Add Source</span>
        </button>
      </p>
      {/*<pre style={{height: "250px"}}>{JSON.stringify(Object.values(item.data.attributesProcessed), null, 2)}</pre>*/}
      {/*<RelationSelect multiple={false}*/}
      {/*                options={Object.values(item.data.attributesProcessed)}*/}
      {/*                value=""*/}
      {/*                onChange={(e:AttributeInterface)=>{*/}
      {/*                  // value.attributeId*/}
      {/*                }}*/}
      {/*                optionKey="_id"*/}
      {/*                optionValue="name" />*/}
      {/*<RelationSelect multiple={false}*/}
      {/*                options={Object.values(item.data.attributesProcessed)}*/}
      {/*                value=""*/}
      {/*                onChange={(e:AttributeInterface)=>{*/}
      {/*                  // value.mergeWith.attributeId*/}
      {/*                }}*/}
      {/*                optionKey="_id"*/}
      {/*                optionValue="name" />*/}

      {/*<ProductVariationList onChange={e=>{}} value={item.variation} />*/}
    </>
  );
};

ProductInventoryComponent.defaultProps = {};

export default ProductInventoryComponent;
