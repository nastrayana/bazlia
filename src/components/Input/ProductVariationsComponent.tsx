import React, {useEffect, useState} from 'react';
import {Data, IdObject} from '../../api/Lib/Item';
import {RelationInputHTMLAttributes} from './InputHTMLAttributes';
import {Attribute, AttributeItem, AttributeType, LegacyProductVariationInterface, MetaModel} from '../../api/attribute';
import {Category, CategoryItem, useItem} from "../../api/category";
import GeneralListComponent from "../Pim/GeneralListComponent";
import {
  EditableAttributeValueCell,
  EditableMLTextValueCell,
  EditableTextValueCell
} from "../Common/DataTable/EditableCells";
import ProductVariationModal from "./ProductVariationModal";
import {price, ProductVariation, ProductVariationInterface} from "../../api/product";
import {Convert} from "../../api/datalist";
import {AttributeListCell, MLStringCell, PriceCell, StringCell} from "../Common/DataTable/Cells";
import {Button, Modal} from "react-bootstrap";

export interface ProductVariationsProps extends RelationInputHTMLAttributes<Data> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  categoryId: string;
  value: LegacyProductVariationInterface[];
  onAddVariation: { (item: ProductVariationInterface): void };
  onEditVariation: { (item: ProductVariationInterface): void };
  onDeleteVariation: { (item: IdObject): void };
  // attributes: ProductAttributeInterface[];
  onChange: { (item: Data): void };
  key?: number;
}

const ProductVariationsComponent: React.FC<ProductVariationsProps> = props => {
  const {
    defaultValue,
    status,
    placeholder,
    iconName,
    onChange,
    onAddVariation,
    onEditVariation,
    onDeleteVariation,
    // onDelete,
    message,
    label,
    required,
    example,
    // modal,
    // entity,
    ...rest
  } = props;


  const {item, setId, setLoaded, setItem} = useItem<CategoryItem>(Category, props.categoryId);


  // const mock = function ():ProductVariationInterface {
  //   let attribute:AttributeItem = Attribute.mapper(
  //       {
  //         name: 'color',
  //         attrType: AttributeType.textBox,
  //         value: Convert.toMLText('red')
  //       } as AttributeItem
  //   );
  //   let attribute2:AttributeItem = Attribute.mapper(
  //       {
  //         name: 'size',
  //         attrType: AttributeType.textBox,
  //         value: Convert.toMLText('large')
  //       } as AttributeItem
  //   );
  //   let model:ProductVariationInterface = ProductVariation(
  //       {
  //         title: Convert.toMLText('test'),
  //         price: price(10),
  //         inheritMediaFrom: Number(10),
  //         name: 'test',
  //         attributes: [
  //           attribute,
  //           attribute2,
  //         ]
  //       } as ProductVariationInterface
  //   );
  //   return model;
  // }


  const [value, setValue] = useState<ProductVariationInterface[]>(Convert.toArrayObject<ProductVariationInterface, LegacyProductVariationInterface>(ProductVariation, props.value));
  // const [value, setValue] = useState<ProductVariationInterface[]>([]);



  //
  // // const [attributes, setAttributes] = useState(props.attributes);
  const [categoryId, setCategoryId] = useState(props.categoryId);
  //
  const addVariation = function (variation:ProductVariationInterface) {
    // if(typeof variations !== 'undefined'){
      // setValue(value.concat([ProductVariation(variations)]));
      // setValue(value.concat([mock()]));
    // }
  }
  //
  //
  const setter = function<T extends number >(index:number, idn:keyof ProductVariationInterface, val : boolean ){
    const newState:Array<ProductVariationInterface> = Array.from(value);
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
    MLStringCell('Title', 'title'),
    AttributeListCell('Attributes', 'attributes'),
    PriceCell('Price', 'price'),
    StringCell('Inherit Media From', 'inheritMediaFrom'),
  ];

  const [hasError, setHasError] = useState(false);

  const [showModal, setShowModal] = useState(false);


  useEffect(()=>{
    setId(props.categoryId as string)
    setCategoryId(props.categoryId)
  },[props.categoryId])
  // useEffect(()=>{
  //   setId(value.id as string)
  //   onChange(value)
  // },[value])

  useEffect(()=>{
    setValue(Convert.toArrayObject<ProductVariationInterface, LegacyProductVariationInterface>(ProductVariation, props.value))
  },[props.value])

  const [attribute, setAttribute] = useState<AttributeItem>();

  return (
      <>
        <p>
          <button className="btn btn-primary mr-1" onClick={e => setShowModal(true)}>
            <i className="fa fa-plus" /> <span>Add Variation</span>
          </button>
        </p>
          <ProductVariationModal
              // onChange={e=>setProductVariation(e)}
              onShow={setShowModal}
              show={showModal}
              onSelect={onAddVariation}
              loaded={true}
              errors={[]}
              onChange={e=>{}}
              // onChange={e=>addVariation(e)}
              value={{} as ProductVariationInterface}
              categoryId={categoryId} />
        {/*<pre style={{height: "250px"}}>{JSON.stringify(Object.values(item.data.attributesProcessed), null, 2)}</pre>*/}
        {/*<RelationSelect multiple={false}*/}
        {/*                options={Object.values(item.data.attributesProcessed)}*/}
        {/*                value=""*/}
        {/*                onChange={(e:AttributeItem)=>{setAttribute(e)}}*/}
        {/*                optionKey="_id"*/}
        {/*                optionValue="name" />*/}

        {/*<ProductVariationList onChange={e=>{}} value={item.variations} />*/}
        <GeneralListComponent
            link={(id,data) => `/pim/product/${data.productId}`}
            selectable={false}
            firstColumn={true}
            title="Product Variations"
            columns={columns}
            items={value}
            nameField="title"

            btnEdit={false}
            errors={null}
            loaded={true}
            btnDelete={true}
            meta={MetaModel({} as any)}
            header={false}
            pagination={false}
        />
      </>
  )
};

ProductVariationsComponent.defaultProps = {};

export default ProductVariationsComponent;
