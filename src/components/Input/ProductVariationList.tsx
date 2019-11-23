import React, {useEffect, useState} from 'react';
import {
  changePartial,
  getDefaultLanguage,
  LanguagesKey,
  ModalSingleSelectListInterface,
  ModelAttributeType
} from '../../api/datalist';
import {Data, getId, ItemManager} from '../../api/Lib/Item';
import {RelationInputHTMLAttributes} from './InputHTMLAttributes';
import {
  Attribute,
  AttributeItem,
  AttributeType,
  ProductAttributeInterface,
  ProductAttributeModel, LegacyProductVariationModel, LegacyProductVariationInterface, MetaModel
} from '../../api/attribute';
import Relation from './Elemenet/Relation';
import {useRelation} from "../../api/category";
import {handleChange} from "../../api/utils";
import GeneralListComponent from "../Pim/GeneralListComponent";

export interface ProductVariationListProps extends RelationInputHTMLAttributes<Data> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  value: LegacyProductVariationInterface[];
  // modal: React.FC<ModalSingleSelectListInterface<any, object>>;
  onChange: { (item: Data): void };
  // onDelete: { (id: string, item?: Data, key?: any): void };
  // entity: ItemManager<AttributeItem>;
  // attributeType: AttributeType;
  key?: number;
}

const ProductVariationList: React.FC<ProductVariationListProps> = props => {
  const {
    defaultValue,
    status,
    placeholder,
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


  const [value, setValue] = useState(props.value);


  // const {data,setId, onChange:onChangeValue} = useRelation(entity,value.id.toString());
  // const{item, setItem, data} = useAttribute(value._id.toString())

  // const changeVal = (val: ModelAttributeType<ProductAttributeInterface>) => {
  //   return ProductAttributeModel({ ...value, ...val });
  // };

  const columns = [
    {
      Header: 'Key',
      accessor: 'key',
    },
    {
      Header: 'Attributes Type',
      accessor: 'attrType',
    },
    {
      Header: 'Status',
      accessor: 'status',
    },
  ];

  const [hasError, setHasError] = useState(false);

  const [showModal, setShowModal] = useState(false);

  // useEffect(()=>{
  //   setId(value.id as string)
  //   onChange(value)
  // },[value])
  return (
      <>
        <GeneralListComponent
            link={(id,data) => `/pim/product/${data.productId}`}
            selectable={false}
            title="Product Variations"
            columns={columns}
            items={value}
            nameField="title"
            btnEdit={true}
            errors={null}
            loaded={true}
            btnDelete={true}
            meta={MetaModel({} as any)}
        />
      </>
  )
};

ProductVariationList.defaultProps = {};

export default ProductVariationList;
