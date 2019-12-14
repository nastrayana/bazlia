import React, { useEffect, useState } from "react";
import { Data, DataItem, getId, ItemManager } from "../../api/Lib/Item";
import { RelationInputHTMLAttributes } from "./InputHTMLAttributes";
import { AttributeInterface, MetaModel } from "../../api/attribute";
import {
  Category,
  CategoryItem,
  useItem,
  useItemList,
  useRelation
} from "../../api/category";
import RelationSelect from "./Elemenet/RelationSelect";
import { Inventory, InventorySourceInterface } from "../../api/inventory";
import { BooleanCell, StatusCell } from "../Common/DataTable/Cells";
import GeneralListComponent from "../Pim/GeneralListComponent";

export interface ProductInventoriesComponentProps
  extends RelationInputHTMLAttributes<Data> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  label?: string;
  required?: boolean;
  example?: string;
  value: number | string;
  key?: number;
}

const ProductInventoriesComponent: React.FC<
  ProductInventoriesComponentProps
> = props => {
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

  const columns = [
    {
      Header: "Title",
      accessor: "title"
    },
    {
      Header: "Prefix",
      accessor: "prefix"
    },
    {
      Header: "Use Limit",
      accessor: "useLimit"
    },
    {
      Header: "Count",
      accessor: "count"
    },
    BooleanCell("Is First Purchase", "isFirstPurchase"),
    StatusCell("Status", "status")
  ];

  const attr = {
    link: (id: any) => `/pim/coupon/${id}/edit`,
    selectable: false,
    title: "Coupons",
    columns: columns,
    btnDelete: true,
    nameField: "nameTranslations",
    iconField: "icon"
  };

  const { data } = useItemList(attr, Inventory, true);

  const [value, setValue] = useState<number>(Number(props.value));
  // const [attributes, setAttributes] = useState(props.attributes);

  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <p>
        <button className="btn btn-primary mr-1" onClick={e => {}}>
          <i className="fa fa-plus" /> <span>Add Source</span>
        </button>
      </p>
      <GeneralListComponent {...data} />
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

ProductInventoriesComponent.defaultProps = {};

export default ProductInventoriesComponent;
