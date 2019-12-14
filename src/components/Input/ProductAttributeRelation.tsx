import React, { useEffect, useState } from "react";
import {
  changePartial,
  getDefaultLanguage,
  LanguagesKey,
  ModalSingleSelectListInterface,
  ModelAttributeType
} from "../../api/datalist";
import { Data, getId, ItemManager } from "../../api/Lib/Item";
import { RelationInputHTMLAttributes } from "./InputHTMLAttributes";
import {
  Attribute,
  AttributeInterface,
  AttributeType,
  ProductAttributeInterface,
  ProductAttributeModel
} from "../../api/attribute";
import Relation from "./Elemenet/Relation";
import { useRelation } from "../../api/category";
import { handleChange } from "../../api/utils";

export interface ProductAttributeRelationProps
  extends RelationInputHTMLAttributes<Data> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  value: ProductAttributeInterface;
  modal: React.FC<ModalSingleSelectListInterface<any, object>>;
  onChange: { (item: Data): void };
  onDelete: { (id: string, item?: Data, key?: any): void };
  entity: ItemManager<AttributeInterface>;
  // attributeType: AttributeType;
  key?: number;
}

const ProductAttributeRelation: React.FC<
  ProductAttributeRelationProps
> = props => {
  const {
    defaultValue,
    status,
    placeholder,
    iconName,
    onChange,
    onDelete,
    message,
    label,
    required,
    example,
    modal,
    entity,
    ...rest
  } = props;

  const pa = ProductAttributeModel(props.value);

  const [value, setValue] = useState(pa);

  const { data, setId, onChange: onChangeValue } = useRelation(
    entity,
    value.id.toString()
  );
  // const{item, setItem, data} = useAttribute(value._id.toString())

  const changeVal = (val: ModelAttributeType<ProductAttributeInterface>) => {
    return ProductAttributeModel({ ...value, ...val });
  };

  const [key, setKey] = useState(
    typeof props.key !== "undefined" ? props.key : -1
  );

  const [hasError, setHasError] = useState(false);

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setId(value.id as string);
    onChange(value);
  }, [onChange, setId, value]);
  const RelationType = () => {
    return (
      <div>
        <div className="input-group m-b">
          <div className="input-group-prepend">
            <button
              className="btn btn-primary"
              onClick={e => setShowModal(true)}
            >
              <i className="fa fa-list" />
            </button>
          </div>
          <Relation
            className="col-4"
            placeholder="Select an attribute..."
            value={getId(value._id)}
            entity={Attribute}
            onClick={e => setShowModal(true)}
          />
          {data.item.attrType === AttributeType.textBox && (
            <input type="text" className="form-control" placeholder="value" />
          )}
          {/*{data.item.attrType === AttributeType.list &&*/}
          {/*<select className="col-4"*/}
          {/*  onChange={e => {*/}
          {/*    handleChange(data.item.options[Number(e.target.value )], setValue, value, 'value');*/}
          {/*  }}*/}
          {/*  value={value.value[getDefaultLanguage()]}*/}
          {/*  >*/}
          {/*  {data.item.options.length > 0 &&*/}
          {/*  data.item.options.map((op, index) => (*/}
          {/*      <option key={index} value={index} selected={op[getDefaultLanguage()] == value.value[getDefaultLanguage()]}>*/}
          {/*        {op[getDefaultLanguage()]}*/}
          {/*      </option>*/}
          {/*  ))}*/}
          {/*</select>*/}
          }
          <input
            type="text"
            className="form-control col-4"
            placeholder="group"
            // value={value.group}
            onChange={e => {
              // setValue(changePartial({group:e.target.value},ProductAttribute));
              // setValue(changeVal({group:e.target.value}) as any);
            }}
          />
          <div className="input-group-append">
            {/*<button className="btn btn-danger" onClick={e => onDelete(getId(item.data.id), item.data, key)}>*/}
            {/*  <i className="fa fa-trash" />*/}
            {/*</button>*/}
          </div>
        </div>
        {example && <span className="form-text">{example}</span>}
        {hasError && (
          <span className="form-text">
            <span className="text-danger">{message}</span>
          </span>
        )}
      </div>
    );
  };
  return (
    <>
      {label && (
        <div
          className={
            "form-group row " + (hasError === true ? " has-error" : "")
          }
        >
          <label className="col-sm-2 col-sm-2 col-form-label">{label}</label>
          <div className="col-sm-10">
            <RelationType />
          </div>
        </div>
      )}
      {!label && <RelationType />}
      {/*<pre>{JSON.stringify(value)}</pre>*/}
      {modal({
        show: showModal,
        onShow: setShowModal,
        onSelect: (e: String) => {
          setValue(changeVal({ _id: e, id: e }));
          setId(e as string);
          // setAttributeType(it.attrType)
          // setValue(new ProductAttribute({_id:e,id:e, ...value}))
        },
        errors: null,
        loaded: true
      })}
    </>
  );
};

ProductAttributeRelation.defaultProps = {};

export default ProductAttributeRelation;
