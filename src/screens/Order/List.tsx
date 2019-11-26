// @ts-ignore
import React, { useState, useEffect, HTMLProps } from 'react';
import 'styles/general.scss';
import { Link } from 'react-router-dom';
import { Order, OrderItem } from '../../api/order';
import GeneralListComponent from '../../components/Pim/GeneralListComponent';
import { Item } from '../../api/Lib/Item';
import { AttributeSet, AttributeSetItem } from '../../api/attribute-set';
import {useItemList} from "../../api/category";
import {Brand} from "../../api/brand";
import {StringCell} from "../../components/Common/DataTable/Cells";

export default function OrderList(): any {
  // const response = Order.request.list({ page: 1, perPage: 5 });

  const columns = [
    {
      Header: 'Status',
      accessor: 'status',
      Cell: ({ ...cell }) => {
        const value = cell.row.original.status;
        return (
            <div>
              {value === 'inProgress' && (
                  <span className="badge badge-info">
                <i className="fa fa-spinner" /> {value}
              </span>
              )}
              {value === 'pending' && (
                  <span className="badge badge-success">
                <i className="fa fa-clock-o" /> {value}
              </span>
              )}
              {value === 'cancelled' && (
                  <span className="badge badge-danger">
                <i className="fa fa-remove" /> {value}
              </span>
              )}
              {value === 'success' && (
                  <span className="badge badge-primary">
                <i className="fa fa-check" /> {value}
              </span>
              )}
              {value === 'failed' && (
                  <span className="badge badge-danger">
                <i className="fa fa-remove" /> {value}
              </span>
              )}
            </div>
        );
      },
    },
    {
      Header: 'Order Id',
      accessor: 'orderId',
    },
    {
      Header: 'Basket Size',
      accessor: 'basketSize',
    },
      StringCell('Purchased On', 'purchasedOn'),
      StringCell('Total Amount', 'totalAmount'),
      StringCell('Basket Size', 'basketSize'),
      StringCell('Paid Amount', 'paidAmount'),
  ];

  const attr = {
    link:(id:any) => `/pim/order/${id}`,
    selectable:false,
    title:"Order",
    columns:columns,
    btnDelete:true,
    nameField:"nameTranslations",
    iconField:"icon"
  }

  const {data, reload, items}  = useItemList(attr, Order)


  // const [item, setItem] = useState(Order.entity.getItem());
  //
  // const [loaded, setLoaded] = useState(false);
  //
  // const [errors, setErrors] = useState({});
  //
  // const Manager = new Item<OrderItem>(Order, setErrors, setLoaded, loaded, setItem);
  //
  //
  // const [items, setItems] = useState(Order.entity.getList());

  // useEffect(() => {
  //   response
  //     .then(function(result) {
  //       console.log(result.data);
  //       const attributeSetlist = Order.entity.getList(result);
  //       console.log(attributeSetlist);
  //
  //       setItems(result.data.content);
  //     })
  //     .catch(function(reason) {
  //       console.log(reason);
  //     })
  //
  //     .finally(function() {});
  // }, []);

  // const [timer, setTimer] = useState(true);
  // useEffect(() => {
  //   if (timer) {
  //     const interval = setInterval(() => {
  //       reload();
  //     }, 5000);
  //     return () => clearInterval(interval);
  //   }
  // }, [timer]);

  return (
    <div className="ibox-content m-b-sm border-bottom ">
      <h3>Order Management</h3>
      <p>Please fill the required fields. Key and Name are required.</p>
      {/*<button onClick={e => setTimer(!timer)} className="btn btn-primary btn-mini btn-delete">*/}
      {/*  <i className={'fa ' + (timer ? 'fa-pause' : 'fa-play')} />*/}
      {/*  <span className="p-2">Auto Refresh</span>*/}
      {/*</button>*/}
      <hr />
      <GeneralListComponent
          {...data}  firstColumn={true}

      />
    </div>
  );
}
