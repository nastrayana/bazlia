// @ts-ignore
import React, { useState, useEffect, HTMLProps, useReducer } from "react";
import "styles/general.scss";
import { Link } from "react-router-dom";
import { User, UserItem, UserManagerInterface } from "../../api/user";
import GeneralListComponent from "../../components/Pim/GeneralListComponent";
import { reducerAll } from "../../api/utils";
import CSVImporterModal from "../../components/Pim/CSVImporterModal";
import {
  BooleanCell,
  BrandCell,
  CategoryCell,
  CounterCell,
  PriceCell,
  StatusCell,
  StringCell
} from "../../components/Common/DataTable/Cells";
import { Category, useItemList } from "../../api/category";
import { Seller } from "../../api/User/seller";
import {Role} from "../../api/User/role";

export default function RoleList(): any {
  // const response = User.request.list({ page: 1, perPage: 5 });

  const columns = [
    StringCell("Name", "name"),
    // StringCell('userType','userType' ),
    // {
    //     Header: 'userType',
    //     accessor: 'userType',
    //     Cell: function({ ...cell }) {
    //         return (
    //             <>
    //                 <pre>{JSON.stringify(cell.cell.value, null, 2)}</pre>
    //             </>
    //         );
    //     },
    // },
  ];

  const attr = {
    link: (id: any, data: UserItem) => `/user/${data.userId}`,
    selectable: false,
    title: "Roles",
    nameField: "name",
    columns: columns,
    btnDelete: true,
    iconField: "icon"
  };
  const { data } = useItemList(attr, Role);
  return (
    <div className="ibox-content m-b-sm border-bottom ">
      <h3>Role Management</h3>
      <p>Please fill the required fields. Key and Name are required.</p>
      <Link
        to={"/user/role/create"}
        className="btn btn-primary btn-mini btn-delete"
      >
        <i className="fa fa-plus" /> Create New Role
      </Link>{" "}
      <hr />
      <GeneralListComponent
        {...data}
      />
    </div>
  );
}
