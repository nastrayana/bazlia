import React, {useEffect, useState} from 'react';
import {
  changePartial,
  getDefaultLanguage,
  LanguagesKey,
  ModalSingleSelectListInterface,
  ModelAttributeType
} from '../../api/datalist';
import {Data, DataItem, getId, ItemManager} from '../../api/Lib/Item';
import {RelationInputHTMLAttributes} from './InputHTMLAttributes';
import {
  Attribute,
  AttributeItem,
  AttributeType,
  ProductAttributeInterface,
  ProductAttributeModel, LegacyProductVariationModel, LegacyProductVariationInterface, MetaModel, ProductMediaInterface
} from '../../api/attribute';
import Relation from './Elemenet/Relation';
import {Category, CategoryItem, useItem, useRelation} from "../../api/category";
import {handleChange} from "../../api/utils";
import GeneralListComponent from "../Pim/GeneralListComponent";
import ProductVariationList from "./ProductVariationList";
import InputSelect from "./Select";
import MultiLingualSelect from "./Elemenet/MultiLingualSelect";
import RelationSelect from "./Elemenet/RelationSelect";
import {
  EditableAttributeValueCell,
  EditableBooleanCell,
  EditableMLTextValueCell,
  EditableTextValueCell
} from "../Common/DataTable/EditableCells";
import ProductVariationModal from "./ProductVariationModal";
import {BooleanCell, ImageCell} from "../Common/DataTable/Cells";

export interface ProductMediaProps extends RelationInputHTMLAttributes<Data> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  value: ProductMediaInterface[];
  // attributes: ProductAttributeInterface[];
  onChange: { (item: Data): void };
  key?: number;
}

const ProductMediaComponent: React.FC<ProductMediaProps> = props => {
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

  const setter = function<T extends number >(index:number, idn:keyof ProductMediaInterface, val : boolean ){
    const newState:Array<ProductMediaInterface> = Array.from(value);
    // @ts-ignore
    newState[index][idn] = val;
    setValue(newState);

  };
  // const {data,setId, onChange:onChangeValue} = useRelation(entity,value.id.toString());
  // const{item, setItem, data} = useAttribute(value._id.toString())

  // const changeVal = (val: ModelAttributeType<ProductAttributeInterface>) => {
  //   return ProductAttributeModel({ ...value, ...val });
  // };

  const columns = [
    ImageCell("Image",'fileName'),
    {
      Header: 'File Name',
      accessor:'fileName'
    },
    {
      Header: 'File Extension',
      accessor:'extension'
    },
    {
      Header: 'File Size',
      accessor:'size'
    },
  ];

  const [hasError, setHasError] = useState(false);

  const [showModal, setShowModal] = useState(false);

  useEffect(()=>{
    setValue(props.value)
  },[props.value])


  return (
      <>
        {/*<pre style={{height: "250px"}}>{JSON.stringify(value, null, 2)}</pre>*/}
        <GeneralListComponent
            link={(id,data) => `/pim/product/${data.productId}`}
            selectable={false}
            title="Product Variations"
            columns={columns}
            items={value}
            // nameField="title"
            btnEdit={false}
            errors={null}
            loaded={true}
            btnDelete={true}
            meta={MetaModel({} as any)}
            header={false}
            pagination={false}
            firstColumn={true}
        />
      </>
  )
};

ProductMediaComponent.defaultProps = {};

export default ProductMediaComponent;
