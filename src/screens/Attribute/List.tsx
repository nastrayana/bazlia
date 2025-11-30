// @ts-ignore
import React, { useState, useEffect, HTMLProps } from "react";

import axios from "axios";

import "styles/general.scss";

import { BootstrapTable, TableHeaderColumn } from "react-bootstrap-table";
import { Link } from "react-router-dom";
import GeneralListComponent from "../../components/Pim/GeneralListComponent";
import Button from "react-bootstrap/Button";
import { Attribute, AttributeInterface } from "../../api/attribute";
import CSVImporterModal from "../../components/Pim/CSVImporterModal";
import { Item } from "../../api/Lib/Item";
import { Jobs, JobsItem } from "../../api/jobs";
import { Simulate } from "react-dom/test-utils";
import { useItemList } from "../../api/category";
import { Spinner } from "../../components/Common/Spinner";
import ProductItemComponent from "../../components/Pim/ProductItemComponent";
import {
  BooleanCell,
  StatusCell
} from "../../components/Common/DataTable/Cells";
import {StringFilter} from "../../components/Common/DataTable/Filters/StringFilter";
import {StringCell} from "../../components/Common/DataTable/Cells/StringCell";

export default function AttributeList(): any {
  const columns = [
    {
        id: "key",
      Header: "Key",
      accessor: "key",
      disableFilters: false,
      disableSorting: false,
      Filter: StringFilter

    },
    {
      Header: "Attribute Type",
      accessor: "attrType"
    },
    StringCell("Deleted At", "deletedAt", true),
    BooleanCell("Mandatory", "mandatory", true),
    StatusCell("Status", "status", true, true)
  ];

  const attr = {
    link: (id: any) => `/pim/attribute/${id}`,
    selectable: false,
    title: "Attributes",
    columns: columns,
    btnDelete: true,
    nameField: "nameTranslations",
    idField: "name"
  };

  const { data, loaded } = useItemList(attr, Attribute);
  const [csvimporter, setCsvImporter] = useState(false);
  return (
    <div className="ibox-content m-b-sm border-bottom ">
      <h3>Attribute Management</h3>
      <p>Please fill the required fields. Key and Name are required.</p>
      <Link
        to={"/pim/attribute/create"}
        className="btn btn-primary btn-mini btn-delete"
      >
        <i className="fa fa-plus" /> Create New
      </Link>{" "}
      <button className="btn btn-primary" onClick={e => setCsvImporter(true)}>
        <i className="fa fa-arrow-circle-right" /> CSV Import
      </button>{" "}
      <button className="btn btn-info">
        <i className="fa fa-arrow-circle-down" /> CSV Export
      </button>{" "}
      <hr />
      <GeneralListComponent {...data} />
      <CSVImporterModal
        onShow={e => setCsvImporter(false)}
        show={csvimporter}
        csvType="attribute"
      />
    </div>
  );
}
