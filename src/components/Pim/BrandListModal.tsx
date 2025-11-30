import axios from "axios";
import React, { Component, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button, Modal } from "react-bootstrap";
import { ItemStatus, ModalSingleSelectListInterface } from "../../api/datalist";
import {
  Category,
  CategoryAttributePayloadModel,
  CategoryItem,
  useItemList
} from "../../api/category";
import GeneralListComponent from "./GeneralListComponent";
import { Item } from "../../api/Lib/Item";
import { Brand, BrandItem } from "../../api/brand";
import { Attribute } from "../../api/attribute";
import { StatusCell } from "../Common/DataTable/Cells";
import {StringFilter} from "../Common/DataTable/Filters/StringFilter";

const BrandListModal: React.FC<
  ModalSingleSelectListInterface<BrandItem, object>
> = props => {
  const [show, setShow] = useState(props.show);

  const { onShow, items, onSelect, ...rest } = props;

  const [select, setSelect] = useState("");

  const columns = [
      StatusCell("Status", "status"),
    {
      Header: "Key",
      accessor: "key",
      disableFilters: false,
      disableSorting: false,
      Filter: StringFilter
    },
  ];

  const attr = {
    link: (id: any) => `/pim/brand/${id}/edit`,
    selectable: true,
    title: "Attributes",
    columns: columns,
    btnDelete: true,
    nameField: "nameTranslations"
  };

  const { data } = useItemList(attr, Brand);

  const handleClose = function() {
    setShow(false);
    onShow(false);
  };
  useEffect(() => {
    setShow(props.show);
  }, [props.show]);
  return (
    <Modal show={show} onHide={handleClose} size={"xl"}>
      <Modal.Header closeButton>
        <Modal.Title>Add Existing Brand</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/*{JSON.stringify(items.data)}*/}
        {/*<GeneralListComponent*/}
        {/*  link={id => `/pim/category/${id}`}*/}
        {/*  selectable={true}*/}
        {/*  title="Brand"*/}
        {/*  columns={columns}*/}
        {/*  items={data.data.list}*/}
        {/*  meta={data.meta}*/}
        {/*  errors={null}*/}
        {/*  loaded={true}*/}
        {/*  {...rest}*/}
        {/*  onSelect={setSelect}*/}
        {/*/>*/}
        <GeneralListComponent
          {...data}
          header={false}
          onSelect={(e, it) => setSelect(e)}
        />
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

export default BrandListModal;
