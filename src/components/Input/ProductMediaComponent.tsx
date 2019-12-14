import React, { useEffect, useState } from "react";
import {
  changePartial,
  Convert,
  getDefaultLanguage,
  LanguagesKey,
  ModalSingleSelectListInterface,
  ModelAttributeType,
  Notify
} from "../../api/datalist";
import { Data, DataItem, getId, ItemManager } from "../../api/Lib/Item";
import { RelationInputHTMLAttributes } from "./InputHTMLAttributes";
import { MetaModel, ImageFileInterface } from "../../api/attribute";
import Relation from "./Elemenet/Relation";
import {
  Category,
  CategoryItem,
  useItem,
  useRelation
} from "../../api/category";
import { handleChange } from "../../api/utils";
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
import { BooleanCell, ImageCell } from "../Common/DataTable/Cells";
import {
  ProductVariation,
  ProductVariationInterface
} from "../../api/Product/variation";
import ProductMediaModal from "./ProductMediaModal";
import api from "../../api";

export interface ProductMediaProps extends RelationInputHTMLAttributes<Data> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  value: ImageFileInterface[];
  // attributes: ProductAttributeInterface[];
  onChange: { (item: Data): void };
  key?: number;
  onAddMedia: { (item: ImageFileInterface): void };
  variation: ProductVariationInterface[];
  productId: number;
}

const ProductMediaComponent: React.FC<ProductMediaProps> = props => {
  const {
    defaultValue,
    status,
    placeholder,
    iconName,
    onChange,
    productId,
    // onDelete,
    message,
    label,
    required,
    example,
    onAddMedia,
    // modal,
    // entity,
    ...rest
  } = props;

  const [value, setValue] = useState(props.value);
  const [variation, setVariation] = useState<ProductVariationInterface[]>(
    Convert.toArrayObject(ProductVariation, props.variation)
  );

  useEffect(() => {
    setVariation(Convert.toArrayObject(ProductVariation, props.variation));
  }, [props.variation]);

  const setter = function<T extends number>(
    index: number,
    idn: keyof ImageFileInterface,
    val: boolean
  ) {
    const newState: Array<ImageFileInterface> = Array.from(value);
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
    ImageCell("Image", "fileName"),
    {
      Header: "File Name",
      accessor: "fileName"
    },
    {
      Header: "File Extension",
      accessor: "extension"
    },
    {
      Header: "File Size",
      accessor: "size"
    },
    BooleanCell("Default", "isDefault")
  ];

  const [hasError, setHasError] = useState(false);

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setValue(props.value);
  }, [props.value]);

  return (
    <>
      <p>
        <button
          className="btn btn-primary mr-1"
          onClick={e => setShowModal(true)}
        >
          <i className="fa fa-plus" /> <span>Add Media</span>
        </button>
      </p>
      <ProductMediaModal
        // onChange={e=>setProductVariation(e)}
        onShow={setShowModal}
        show={showModal}
        onSelect={onAddMedia}
        loaded={true}
        errors={[]}
        onChange={e => {}}
        variation={variation}
        productId={productId}
        // onChange={e=>addVariation(e)}
        value={{} as ProductVariationInterface}
      />
      {/*<pre style={{maxHeight: "250px"}}>{JSON.stringify(value, null, 2)}</pre>*/}
      {variation.map(varitem => (
        <>
          <br />
          <hr />
          <p>Variation ID : #{varitem.variationId}</p>
          <GeneralListComponent
            link={data => `/pim/product/${data.productId}`}
            selectable={false}
            title={varitem.name}
            columns={columns}
            items={varitem.media}
            // nameField="title"
            btnEdit={false}
            errors={null}
            loaded={true}
            btnDelete={true}
            meta={MetaModel({} as any)}
            header={false}
            pagination={false}
            firstColumn={true}
            customBtn={[
              item => (
                <button
                  className="btn btn-primary btn-mini mr-1 ml-1"
                  onClick={e => {
                    api
                      .request({
                        method: "POST",
                        url: `/pim/product/${productId}/media/setDefault`,
                        data: {
                          variationId: varitem.variationId,
                          fileName: item.fileName,
                          isDefault: !item.isDefault
                        },
                        headers: { "X-Requested-With": "XMLHttpRequest" }
                      })
                      .then((response: any) => {
                        // const data = response.data;
                        // const fileURL = data.secure_url // You should store this URL for future references in your app
                        // console.log(response);
                        Notify.Success("Updated Successfully");

                        setTimeout(function() {
                          window.location.reload();
                        }, 3000);
                      })
                      .catch(function(reason) {
                        Notify.Error("Error");
                      });
                  }}
                >
                  <i className="fa fa-check" />
                </button>
              )
            ]}
            onDelete={e => {
              api
                .request({
                  method: "POST",
                  url: `/pim/product/${productId}/media/delete`,
                  data: {
                    variationId: varitem.variationId,
                    fileName: e
                  },
                  headers: { "X-Requested-With": "XMLHttpRequest" }
                })
                .then((response: any) => {
                  // const data = response.data;
                  // const fileURL = data.secure_url // You should store this URL for future references in your app
                  // console.log(response);
                  Notify.Success("Deleted");

                  setTimeout(function() {
                    window.location.reload();
                  }, 3000);
                })
                .catch(function(reason) {
                  Notify.Error("Error");
                });
            }}
          />
        </>
      ))}
    </>
  );
};

ProductMediaComponent.defaultProps = {};

export default ProductMediaComponent;
