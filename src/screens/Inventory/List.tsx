// @ts-ignore
import React, { useState, useEffect, HTMLProps, useReducer } from "react";
import "styles/general.scss";
import { Link } from "react-router-dom";
import { Inventory } from "../../api/inventory";
import GeneralListComponent from "../../components/Pim/GeneralListComponent";
import { reducerAll } from "../../api/utils";
import CSVImporterModal from "../../components/Pim/CSVImporterModal";

export default function InventoryList(): any {
  const response = Inventory.request.list({ page: 1, perPage: 5 });

  const columns = [
    {
      Header: "Key",
      accessor: "key"
    },
    {
      Header: "Inventory Type",
      accessor: "attrType"
    },
    {
      Header: "Status",
      accessor: "status"
    }
  ];

  const [items, setItems] = useState(Inventory.entity.getList());
  const [csvimporter, setCsvImporter] = useState(false);

  useEffect(() => {
    response
      .then(function(result) {
        console.log(result.data);
        const inventorylist = Inventory.entity.getList(result);
        console.log(inventorylist);

        setItems(result.data.content);
      })
      .catch(function(reason) {
        console.log(reason);
      })

      .finally(function() {});
  }, [response]);
  return (
    <div className="ibox-content m-b-sm border-bottom ">
      <h3>Inventory Management</h3>
      <p>Please fill the required fields. Key and Name are required.</p>
      <Link
        to={"/pim/inventory/create"}
        className="btn btn-primary btn-mini btn-delete"
      >
        <i className="fa fa-plus"></i> Create New
      </Link>{" "}
      <button className="btn btn-primary" onClick={e => setCsvImporter(true)}>
        <i className="fa fa-arrow-circle-right"></i> CSV Import
      </button>{" "}
      <button className="btn btn-info">
        <i className="fa fa-arrow-circle-down"></i> CSV Export
      </button>{" "}
      <hr />
      <GeneralListComponent
        link={data => `/pim/inventory/${data.inventoryId}`}
        selectable={false}
        title="Inventorys"
        columns={columns}
        items={items.data.list}
        meta={items.meta}
        nameField="title"
        btnEdit={true}
        errors={null}
        loaded={true}
        btnDelete={true}
      />
      {/*<CSVImporterModal onShow={e => setCsvImporter(false)} show={csvimporter} csvType="inventory" />*/}
    </div>
  );
}
