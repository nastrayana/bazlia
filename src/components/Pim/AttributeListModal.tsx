import React, { Component, useState, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import { ItemStatus, ModalSingleSelectListInterface } from "../../api/datalist";
import { Attribute, AttributeInterface } from "../../api/attribute";
import GeneralListComponent from "./GeneralListComponent";
import {
  CategoryAttributePayloadInterface,
  CategoryAttributePayloadModel,
  useItemList
} from "../../api/category";
import BooleanInput from "../Input/BooleanInput";
import { handleChange } from "../../api/utils";
import { BooleanCell, StatusCell } from "../Common/DataTable/Cells";
import {StringFilter} from "../Common/DataTable/Filters/StringFilter";

const AttributeListModal: React.FC<
  ModalSingleSelectListInterface<CategoryAttributePayloadInterface, object>
> = props => {
  const [show, setShow] = useState(props.show);

  const { onShow, items, onSelect, ...rest } = props;

  // const [data, setData] = useState(Attribute.entity.getList());
  //
  const [select, setSelect] = useState<CategoryAttributePayloadInterface>(
    CategoryAttributePayloadModel()
  );
  //
  // const [loaded, setLoaded] = useState(false);
  //
  // const [errors, setErrors] = useState({});
  //
  // const Manager = new Item<AttributeInterface>(Attribute, setErrors, setLoaded, loaded);

  const columns = [
    {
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
    BooleanCell("Mandatory", "mandatory"),
    StatusCell("Status", "status")
  ];
  const attr = {
    link: (id: any) => `/pim/attribute/${id}`,
    selectable: true,
    title: "Attributes",
    columns: columns,
    btnDelete: true,
    nameField: "nameTranslations"
  };

  const { data } = useItemList(attr, Attribute);

  useEffect(() => {
    if (props.show) {
      // const response = Attribute.request.list({ page: 1, perPage: 5 });
      //
      // response
      //   .then(function(result) {
      //     console.log(result.data.content);
      //     setData(result.data.content);
      //   })
      //   .catch(function(reason) {
      //     console.log(reason);
      //   })
      //
      //   .finally(function() {});
    }
  }, [props.show]);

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
        <Modal.Title>Add Existing Attributes</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/*{JSON.stringify(items.data)}*/}
        <GeneralListComponent
          {...data}
          header={false}
          onSelect={(e, it) => setSelect(CategoryAttributePayloadModel(it))}
        />
        <hr />
        {/*{JSON.stringify(select.mandatory)}*/}
        <BooleanInput
          label="Mandatory"
          value={select.mandatory}
          trueValue={true}
          falseValue={false}
          onChange={e => handleChange(e, setSelect, select, "mandatory")}
        />
        <BooleanInput
          label="Variation Allowed"
          value={select.variationAllowed}
          trueValue={true}
          falseValue={false}
          onChange={e => handleChange(e, setSelect, select, "variationAllowed")}
        />
        <BooleanInput
          label="Displayable"
          value={select.displayable}
          trueValue={true}
          falseValue={false}
          onChange={e => handleChange(e, setSelect, select, "displayable")}
        />
        <BooleanInput
          label="Filterable"
          value={select.filterable}
          trueValue={true}
          falseValue={false}
          onChange={e => handleChange(e, setSelect, select, "filterable")}
        />
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button
          variant="primary"
          disabled={select._id == ""}
          onClick={(e: any) => {
            onSelect(select, select);
            handleClose();
          }}
        >
          Select
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AttributeListModal;
