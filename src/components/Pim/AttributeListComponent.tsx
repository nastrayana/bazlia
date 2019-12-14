import { Attribute, AttributeInterface, MetaModel } from "../../api/attribute";
import React, { useEffect, useState } from "react";
import { MainListComponentInterface } from "../../api/datalist";

import GeneralListComponent from "./GeneralListComponent";

const AttributeListComponent: React.FC<
  MainListComponentInterface<AttributeInterface, object>
> = props => {
  const { ...rest } = props;

  const columns = [
    {
      Header: "Key",
      accessor: "key"
    },
    {
      Header: "Attribute Type",
      accessor: "attrType"
    },
    {
      Header: "Mandatory",
      accessor: "mandatory"
    },
    {
      Header: "Group",
      accessor: "group"
    },
    {
      Header: "Variation Allowed",
      accessor: "variationAllowed"
    }
  ];

  const [items, setItems] = useState(
    typeof props.items !== "undefined" ? props.items : []
  );

  return (
    <GeneralListComponent
      link={id => `/pim/attribute/${id}`}
      selectable={false}
      title="Attributes"
      columns={columns}
      items={items}
      errors={null}
      loaded={true}
      btnDelete={true}
      meta={MetaModel({} as any)}
      {...rest}
    />
  );
};
export default AttributeListComponent;
