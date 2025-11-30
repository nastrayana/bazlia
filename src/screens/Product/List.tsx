// @ts-ignore
import React, { useState, useEffect, HTMLProps, useReducer } from "react";
import "styles/general.scss";
import { Link } from "react-router-dom";
import { Product, ProductItem } from "../../api/product";
import GeneralListComponent from "../../components/Pim/GeneralListComponent";
import { reducerAll } from "../../api/utils";
import CSVImporterModal from "../../components/Pim/CSVImporterModal";
import {
  BooleanCell,
  BrandCell,
  CategoryCell,
  CounterCell,
  PriceCell,
  StatusCell
} from "../../components/Common/DataTable/Cells";
import { Category, useItemList } from "../../api/category";
import {StringFilter} from "../../components/Common/DataTable/Filters/StringFilter";

export default function ProductList(): any {
  // const response = Product.request.list({ page: 1, perPage: 5 });

  const columns = [
    {
      Header: "Product Id",
      accessor: "productId",
      disableFilters: false,
      disableSorting: false,
      Filter: StringFilter
    },
    CategoryCell("Primary Category", "primaryCategoryObject"),
    CategoryCell("Secondary Category", "secondaryCategoryObject"),
    CounterCell("Variations", "variations"),
    PriceCell("Price", "price"),
    BrandCell("Brand", "brand"),
    StatusCell("Status", "status")
  ];

  const attr = {
    link: (id: any, data: ProductItem) => `/pim/product/${data.productId}`,
    selectable: false,
    title: "Products",
    nameField: "title",
    columns: columns,
    btnDelete: false,
    iconField: "icon"
  };
  const { data } = useItemList(attr, Product);
  // const [items, setItems] = useState(Product.entity.getList());
  const [csvimporter, setCsvImporter] = useState(false);

  // useEffect(() => {
  //   response
  //     .then(function(result) {
  //       console.log(result.data);
  //       const productlist = Product.entity.getList(result);
  //       console.log(productlist);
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
    <div className="ibox-content m-b-sm border-bottom ">
      <h3>Product Management</h3>
      <p>Please fill the required fields. Key and Name are required.</p>
      <Link
        to={"/pim/product/create"}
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
      {/*<GeneralListComponent*/}
      {/*  link={(id,data) => `/pim/product/${data.productId}`}*/}
      {/*  selectable={false}*/}
      {/*  title="Products"*/}
      {/*  columns={columns}*/}
      {/*  items={items.data}*/}
      {/*  meta={items.meta}*/}
      {/*  nameField="title"*/}
      {/*  btnEdit={true}*/}
      {/*  errors={null}*/}
      {/*  loaded={true}*/}
      {/*  btnDelete={true}*/}
      {/*/>*/}
      <CSVImporterModal
        onShow={e => setCsvImporter(false)}
        show={csvimporter}
        csvType="product"
      />
    </div>
  );
}
