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
import { Operator } from "../../api/User/operator";

export default function UserOperatorList(): any {
  // const response = User.request.list({ page: 1, perPage: 5 });

  const columns = [
    StringCell("First Name", "firstName"),
    StringCell("Last Name", "lastName"),
    StringCell("Mobile", "mobile"),
    StringCell("Email", "email"),
    StringCell("userId", "userId"),
    StringCell("Roles", "roles")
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
    title: "Users",
    nameField: "title",
    columns: columns,
    btnDelete: false,
    iconField: "icon"
  };
  const { data } = useItemList(attr, Operator);
  // const [items, setItems] = useState(User.entity.getList());
  const [csvimporter, setCsvImporter] = useState(false);

  // useEffect(() => {
  //   response
  //     .then(function(result) {
  //       console.log(result.data);
  //       const userlist = User.entity.getList(result);
  //       console.log(userlist);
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
      <h3>Operator Management</h3>
      <p>Please fill the required fields. Key and Name are required.</p>
      <Link
        to={"/user/Operator/create"}
        className="btn btn-primary btn-mini btn-delete"
      >
        <i className="fa fa-plus"></i> Create New Operator
      </Link>{" "}
      <hr />
      <GeneralListComponent
        {...data}
        nameField="lastName"
        // firstColumn={true}
      />
      {/*<GeneralListComponent*/}
      {/*  link={(id,data) => `/pim/user/${data.userId}`}*/}
      {/*  selectable={false}*/}
      {/*  title="Users"*/}
      {/*  columns={columns}*/}
      {/*  items={items.data}*/}
      {/*  meta={items.meta}*/}
      {/*  nameField="title"*/}
      {/*  btnEdit={true}*/}
      {/*  errors={null}*/}
      {/*  loaded={true}*/}
      {/*  btnDelete={true}*/}
      {/*/>*/}
    </div>
  );
}
