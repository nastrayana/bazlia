// @ts-ignore
import React, { useState, useEffect, HTMLProps } from "react";
import "styles/general.scss";
import { Link } from "react-router-dom";
import { Brand } from "../../api/brand";
import GeneralListComponent from "../../components/Pim/GeneralListComponent";
import CSVImporterModal from "../../components/Pim/CSVImporterModal";
import { useItemList } from "../../api/category";
import { Attribute } from "../../api/attribute";
import {
  BooleanCell,
  StatusCell
} from "../../components/Common/DataTable/Cells";
import {StringFilter} from "../../components/Common/DataTable/Filters/StringFilter";
import {StringCell} from "../../components/Common/DataTable/Cells/StringCell";

export default function BrandList(): any {
  const columns = [
        StringCell("Key", 'key', true, true),
        StatusCell("Status", "status")
  ];

  const attr = {
    link: (id: any) => `/pim/brand/${id}/edit`,
    selectable: false,
    title: "Brands",
    columns: columns,
    btnDelete: false,
    nameField: "nameTranslations",
    iconField: "icon"
  };

  const { data } = useItemList(attr, Brand);
  const [csvimporter, setCsvImporter] = useState(false);
  return (
    <div className="ibox-content m-b-sm border-bottom ">
      <h3>Brand Management</h3>
      <p>Please fill the required fields. Key and Name are required.</p>
      <Link
        to={"/pim/brand/create"}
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
      <GeneralListComponent {...data} />
      <CSVImporterModal
        onShow={e => setCsvImporter(false)}
        show={csvimporter}
        csvType="brand"
      />
    </div>
  );
}
