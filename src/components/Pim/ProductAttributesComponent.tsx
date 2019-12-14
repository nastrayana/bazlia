import {
  AttributeInterface,
  AttributeObjectInterface,
  AttributeObjectModel,
  AttributeOverrideInterface,
  ProductAttributeInterface
} from "../../api/attribute";
import React, { useEffect, useState } from "react";
import {
  Convert,
  ItemStatus,
  MainListComponentInterface,
  Notify
} from "../../api/datalist";
import { handleChange, handleChangeResult, handleEvent } from "../../api/utils";
import { Category, CategoryItem, useItem } from "../../api/category";
import { Data, getId } from "../../api/Lib/Item";
import FormValue from "../Common/Form/Generator/FormValue";

interface ProductAttributeComponentInterface
  extends MainListComponentInterface<AttributeOverrideInterface, Data> {
  value: ProductAttributeInterface[];
  categoryId: string;
  onChange: {
    (item: ProductAttributeInterface[] | AttributeInterface[]): void;
  };
  filter: {
    (
      value: AttributeInterface,
      index: number,
      array: AttributeInterface[]
    ): boolean;
  };
}

const ProductAttributesComponent: React.FC<
  ProductAttributeComponentInterface
> = props => {
  const { onChange, filter, ...rest } = props;

  const { item, setId, setLoaded, loaded, setItem, data } = useItem<
    CategoryItem
  >(Category, props.categoryId, true);

  // const[value, setValue] = useState<AttributeValuesInterface>(AttributeValuesModel(props.value));

  const [value, setValue] = useState<AttributeObjectInterface>(
    AttributeObjectModel({})
  );

  const handleChanges = function() {
    // let ov:ProductAttributeInterface[] = Convert.toArrayObject<ProductAttributeInterface>(ProductAttributeModel, item.data.attributesProcessed);
    // let ov:ProductAttributeInterface[] = Convert.toArrayObject<ProductAttributeInterface>(ProductAttributeModel, Object.values(value));
    // onChange(ov)
  };

  useEffect(() => {
    // setValue(item.data.attributes)

    let values: AttributeInterface[] = item.data.attributes.filter(filter);

    setValue(AttributeObjectModel(props.value, values));
  }, [filter, item, props.value]);

  useEffect(() => {
    // setValue(item.data.attributes)

    if (loaded) {
      onChange(Object.values(value));
    }
  }, [loaded, onChange, value]);

  useEffect(() => {
    setLoaded(false);
    setId(props.categoryId);
  }, [props.categoryId, setId, setLoaded]);

  return (
    <>
      {item.data.attributes.filter(filter).map((v, k) => (
        <FormValue
          options={v.options}
          value={
            typeof value[v.key] !== "undefined"
              ? value[v.key].value
              : Convert.toMLArray()
          }
          defaultValue={v.value}
          onChangeValues={e => {
            handleChange(e, setValue, value, v.key, "value");
          }}
          type={v.attrType}
          label={v.name}
        />
      ))}
    </>
  );
};
export default ProductAttributesComponent;
