// @ts-ignore
import React, { useState, useEffect, HTMLProps } from 'react';
import 'styles/general.scss';
import { Link } from 'react-router-dom';
import { Jobs, JobsItem } from '../../api/jobs';
import GeneralListComponent from '../../components/Pim/GeneralListComponent';
import { Item } from '../../api/Lib/Item';
import { AttributeSet, AttributeSetItem } from '../../api/attribute-set';
import {useItemList} from "../../api/category";
import {Brand} from "../../api/brand";
import {Spinner} from "../../components/Common/Spinner";

export default function JobsList(): any {
  // const response = Jobs.request.list({ page: 1, perPage: 5 });

  const columns = [
    {
      Header: 'Title',
      accessor: 'title',
    },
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
      Header: 'Type',
      accessor: 'type',
    },
    {
      Header: 'Rows',
      accessor: 'info.rowsCount',
    },
    {
      Header: 'Successful Rows',
      accessor: 'info.successfulRows',
    },
  ];

  const attr = {
    link:(id:any) => `/pim/jobs/${id}`,
    selectable:false,
    title:"Jobs",
    columns:columns,
    btnDelete:true,
    nameField:"nameTranslations",
    iconField:"icon"
  }

  const {data, reload, loaded}  = useItemList(attr, Jobs)


  // const [item, setItem] = useState(Jobs.entity.getItem());
  //
  // const [loaded, setLoaded] = useState(false);
  //
  // const [errors, setErrors] = useState({});
  //
  // const Manager = new Item<JobsItem>(Jobs, setErrors, setLoaded, loaded, setItem);
  //
  //
  // const [items, setItems] = useState(Jobs.entity.getList());

  // useEffect(() => {
  //   response
  //     .then(function(result) {
  //       console.log(result.data);
  //       const attributeSetlist = Jobs.entity.getList(result);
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

  const [timer, setTimer] = useState(true);
  useEffect(() => {
    if (timer && loaded) {
      const interval = setInterval(() => {
        loaded && reload();
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [timer, loaded]);

  return (
    <div className="ibox-content m-b-sm border-bottom ">
      <h3>Jobs Management</h3>
      <p>Please fill the required fields. Key and Name are required.</p>
      <button onClick={e => setTimer(!timer)} className="btn btn-primary btn-mini btn-delete">
        <i className={'fa ' + (timer ? 'fa-pause' : 'fa-play')} />
        <span className="p-2">Auto Refresh</span>
      </button>
      <hr />
      <GeneralListComponent
          {...data}
      />
    </div>
  );
}
