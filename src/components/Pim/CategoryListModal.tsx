import axios from "axios";
import React, { Component, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button, Modal } from "react-bootstrap";
import { ItemStatus, ModalSingleSelectListInterface } from "../../api/datalist";
import { Category, CategoryItem, useItemList } from "../../api/category";
import GeneralListComponent, {
  GeneralListComponentInterface
} from "./GeneralListComponent";
import { Item } from "../../api/Lib/Item";
import { BooleanCell, StatusCell } from "../Common/DataTable/Cells";

const CategoryListModal: React.FC<
  ModalSingleSelectListInterface<CategoryItem, object>
> = props => {
  const [show, setShow] = useState(props.show);

  const { onShow, items, onSelect, ...rest } = props;

  // const [data, setData] = useState(Category.entity.getList());

  const [select, setSelect] = useState("");

  // const [loaded, setLoaded] = useState(false);

  // const [errors, setErrors] = useState({});

  // const Manager = new Item<CategoryItem>(Category, setErrors, setLoaded, loaded);

  const columns = [
    {
      Header: "Key",
      accessor: "key"
    },
    {
      Header: "Commission",
      accessor: "commission"
    },
    BooleanCell("Variation Allowed", "variationAllowed"),
    StatusCell("Status", "status")
  ];
  const attr = {
    link: (id: any) => `/pim/category/${id}`,
    selectable: true,
    title: "Categories",
    columns: columns,
    btnDelete: true,
    nameField: "nameTranslations",
    iconField: "icon"
  };
  const { data, load } = useItemList(attr, Category, true);

  //
  // const columns = [
  //   {
  //     Header: 'Key',
  //     accessor: 'key',
  //   },
  //   {
  //     Header: 'Category Type',
  //     accessor: 'attrType',
  //   },
  //   {
  //     Header: 'Mandatory',
  //     accessor: 'mandatory',
  //     Cell: function({ ...cell }) {
  //       return (
  //         <>
  //           {cell.cell.value == true && (
  //             <span className="btn btn-sm btn-primary">
  //               <i className="fa fa-check" />
  //             </span>
  //           )}
  //           {cell.cell.value == false && (
  //             <span className="btn btn-sm btn-danger">
  //               <i className="fa fa-remove" />
  //             </span>
  //           )}
  //         </>
  //       );
  //     },
  //   },
  //   {
  //     Header: 'Status',
  //     accessor: 'status',
  //     Cell: function({ ...cell }) {
  //       return (
  //         <>
  //           {cell.cell.value == ItemStatus.active && (
  //             <span className="btn btn-sm btn-primary">
  //               <i className="fa fa-check" />
  //             </span>
  //           )}
  //           {cell.cell.value == ItemStatus.inactive && (
  //             <span className="btn btn-sm btn-danger">
  //               <i className="fa fa-remove" />
  //             </span>
  //           )}
  //         </>
  //       );
  //     },
  //   },
  // ];

  // useEffect(() => {
  //   if (props.show && !loaded) {
  //     const response = Category.request.list({ page: 1, perPage: 5 });
  //
  //     response
  //       .then(function(result) {
  //         console.log(result.data.content);
  //         setData(result.data.content);
  //         setLoaded(true);
  //       })
  //       .catch(function(reason) {
  //         console.log(reason);
  //       })
  //
  //       .finally(function() {});
  //   }
  // }, [props.show]);

  const handleClose = function() {
    setShow(false);
    onShow(false);
  };
  useEffect(() => {
    if (props.show) {
      console.log("Load");
      load();
    }
    setShow(props.show);
  }, [load, props.show]);
  return (
    <Modal show={show} onHide={handleClose} size={"xl"}>
      <Modal.Header closeButton>
        <Modal.Title>Add Existing Categorys</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/*{JSON.stringify(items.data)}*/}
        <GeneralListComponent {...rest} {...data} onSelect={setSelect} />
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button
          variant="primary"
          disabled={select.length == 0}
          onClick={(e: any) => {
            onSelect(select);
            handleClose();
          }}
        >
          Select
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CategoryListModal;
