import { Attribute, AttributeInterface, MetaModel } from "../../api/attribute";
import React, { useEffect, useState } from "react";
import { MainListComponentInterface } from "../../api/datalist";

import GeneralListComponent from "./GeneralListComponent";
import { CategoryItem } from "../../api/category";

const CategoryListComponent: React.FC<
  MainListComponentInterface<CategoryItem, object>
> = props => {
  const { ...rest } = props;

  const columns = [
    {
      Header: "Key",
      accessor: "key"
    },
    {
      Header: "Path",
      accessor: "path"
    }
    // {
    //     Header: "Mandatory",
    //     accessor: "mandatory"
    // },
    // {
    //     Header: "Group",
    //     accessor: "group"
    // },
    // {
    //     Header: "Variation Allowed",
    //     accessor: "variationAllowed"
    // }
  ];

  const [items, setItems] = useState(
    typeof props.items !== "undefined" ? props.items : []
  );

  return (
    <GeneralListComponent
      link={id => `/pim/category/${id}`}
      selectable={false}
      title="Categories"
      columns={columns}
      items={items}
      meta={MetaModel({} as any)}
      errors={null}
      loaded={true}
      btnDelete={true}
      {...rest}
    />
  );
};
export default CategoryListComponent;
