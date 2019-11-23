import axios from 'axios';
import React, { Component, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, Modal } from 'react-bootstrap';
import { ItemStatus, ModalSingleSelectListInterface } from '../../api/datalist';
import { AttributeSet } from '../../api/attribute-set';
import { Attribute, AttributeItem } from '../../api/attribute';
import GeneralListComponent from './GeneralListComponent';
import { Item } from '../../api/Lib/Item';
import {useItemList} from "../../api/category";

const ProductVariationModal: React.FC<ModalSingleSelectListInterface<AttributeItem, object>> = props => {
  const [show, setShow] = useState(props.show);

  const { onShow, items, onSelect, ...rest } = props;

  // const [data, setData] = useState(Attribute.entity.getList());
  //
  const [select, setSelect] = useState('');
  //
  // const [loaded, setLoaded] = useState(false);
  //
  // const [errors, setErrors] = useState({});
  //
  // const Manager = new Item<AttributeItem>(Attribute, setErrors, setLoaded, loaded);


  const columns = [
    {
      Header: 'Key',
      accessor: 'key',
    },
    {
      Header: 'Attribute Type',
      accessor: 'attrType',
    },
    {
      Header: 'Mandatory',
      accessor: 'mandatory',
      Cell: function({ ...cell }) {
        return (
          <>
            {cell.cell.value == true && (
              <span className="btn btn-sm btn-primary">
                <i className="fa fa-check" />
              </span>
            )}
            {cell.cell.value == false && (
              <span className="btn btn-sm btn-danger">
                <i className="fa fa-remove" />
              </span>
            )}
          </>
        );
      },
    },
    {
      Header: 'Status',
      accessor: 'status',
      Cell: function({ ...cell }) {
        return (
          <>
            {cell.cell.value == ItemStatus.active && (
              <span className="btn btn-sm btn-primary">
                <i className="fa fa-check" />
              </span>
            )}
            {cell.cell.value == ItemStatus.inactive && (
              <span className="btn btn-sm btn-danger">
                <i className="fa fa-remove" />
              </span>
            )}
          </>
        );
      },
    },
  ];
  const attr = {

    link:(id:any) => `/pim/attribute/${id}`,
    selectable:true,
    title:"Attributes",
    columns:columns,
    btnDelete:true,
    nameField:"nameTranslations"
  }

  const {data}  = useItemList(attr, Attribute)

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
    <Modal show={show} onHide={handleClose} size={'xl'}>
      <Modal.Header closeButton>
        <Modal.Title>Add Existing Attributes</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/*{JSON.stringify(items.data)}*/}
        <GeneralListComponent
            {...data}
          // link={id => `/pim/attribute/${id}`}
          // selectable={true}
          // title="Attributes"
          // columns={columns}
          // items={data.data}
          // meta={data.meta}
          // errors={null}
          // loaded={true}
          // {...rest}
          onSelect={setSelect}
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

export default ProductVariationModal;
