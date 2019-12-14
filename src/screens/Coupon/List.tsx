// @ts-ignore
import React, { useState, useEffect, HTMLProps } from "react";
import "styles/general.scss";
import { Link } from "react-router-dom";
import { CouponTemplate } from "../../api/coupon";
import GeneralListComponent from "../../components/Pim/GeneralListComponent";
import CSVImporterModal from "../../components/Pim/CSVImporterModal";
import { useItemList } from "../../api/category";
import { Attribute } from "../../api/attribute";
import {
  BooleanCell,
  StatusCell
} from "../../components/Common/DataTable/Cells";

export default function CouponTemplateList(): any {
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

  const { data } = useItemList(attr, CouponTemplate);

  // const [items, setItems] = useState(Coupon.entity.getList());
  const [csvimporter, setCsvImporter] = useState(false);
  return (
    <div className="ibox-content m-b-sm border-bottom ">
      <h3>Coupon Management</h3>
      <p>Please fill the required fields. Key and Name are required.</p>
      <Link
        to={"/pim/coupon/create"}
        className="btn btn-primary btn-mini btn-delete"
      >
        <i className="fa fa-plus"></i> Create New
      </Link>{" "}
      <hr />
      <GeneralListComponent {...data} />
    </div>
  );
}
