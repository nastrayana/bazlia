// @ts-ignore
import React, { useState, useEffect, HTMLProps } from "react";

import axios from "axios";

import "styles/general.scss";

import { BootstrapTable, TableHeaderColumn } from "react-bootstrap-table";
import { Link } from "react-router-dom";
import GeneralListComponent from "../../components/Pim/GeneralListComponent";
import Button from "react-bootstrap/Button";
import { Category, CategoryItem, useItemList } from "../../api/category";
import CSVImporterModal from "../../components/Pim/CSVImporterModal";
import {
  BooleanCell,
  StatusCell
} from "../../components/Common/DataTable/Cells";
import { Brand } from "../../api/brand";
import {StringFilter} from "../../components/Common/DataTable/Filters/StringFilter";

export default function CategoryList(): any {
  // const response = Category.request.list({ page: 1, perPage: 5 });
  const columns = [
    {
      Header: "Key",
      accessor: "key",
      disableFilters: false,
      disableSorting: false,
      Filter: StringFilter
    },
    {
      Header: "Commission",
      accessor: "commission"
    },
    {
      Header: "Path",
      accessor: "path"
    },
    StatusCell("Status", "status")
  ];
  const attr = {
    link: (id: any) => `/pim/category/${id}/edit`,
    selectable: false,
    title: "Categories",
    columns: columns,
    btnDelete: true,
    nameField: "nameTranslations",
    iconField: "icon"
  };
  const { data } = useItemList(attr, Category);

  // const [items, setItems] = useState(Category.entity.getList());
  const [csvimporter, setCsvImporter] = useState(false);

  // useEffect(() => {
  //   response
  //     .then(function(result) {
  //       console.log(result.data);
  //       const categorylist = Category.entity.getList(result);
  //       console.log(categorylist);
  //
  //       setItems(result.data.content);
  //     })
  //     .catch(function(reason) {
  //       console.log(reason);
  //     })
  //
  //     .finally(function() {});
  // }, []);

  return (
    <>
      {/*<h1>Categorys</h1>*/}

      <div className="ibox-content m-b-sm border-bottom ">
        <h3>Category Management</h3>
        <p>Please fill the required fields. Key and Name are required.</p>
        <Link
          to={"/pim/category/create"}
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
        {/*<GeneralListComponent*/}
        {/*  link={id => `/pim/category/${id}`}*/}
        {/*  selectable={false}*/}
        {/*  title="Categories"*/}
        {/*  columns={columns}*/}
        {/*  items={items.data}*/}
        {/*  meta={items.meta}*/}
        {/*  errors={null}*/}
        {/*  loaded={true}*/}
        {/*  btnDelete={true}*/}
        {/*  iconField="icon"*/}
        {/*  nameField="nameTranslations"*/}
        {/*/>*/}
        <GeneralListComponent {...data} />
        <CSVImporterModal
          onShow={e => setCsvImporter(false)}
          show={csvimporter}
          csvType="category"
        />
      </div>
    </>
  );
}
