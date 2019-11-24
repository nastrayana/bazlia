// @ts-ignore
import React, { useState, useEffect, HTMLProps } from 'react';
import 'styles/general.scss';
import { Link } from 'react-router-dom';
import { Brand } from '../../api/brand';
import GeneralListComponent from '../../components/Pim/GeneralListComponent';

export default function BrandList(): any {
  const response = Brand.request.list({ page: 1, perPage: 5 });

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
      Header: 'Status',
      accessor: 'status',
    },
  ];

  const [items, setItems] = useState(Brand.entity.getList());

  useEffect(() => {
    response
      .then(function(result) {
        console.log(result.data);
        const attributeSetlist = Brand.entity.getList(result);
        console.log(attributeSetlist);

        setItems(result.data.content);
      })
      .catch(function(reason) {
        console.log(reason);
      })

      .finally(function() {});
  }, []);
  return (
    <div className="ibox-content m-b-sm border-bottom ">
      <h3>Brand Management</h3>
      <p>Please fill the required fields. Key and Name are required.</p>
      <Link to={'/pim/attribute-set/create'} className="btn btn-primary btn-mini btn-delete">
        <i className="fa fa-plus"></i> Create New
      </Link>{' '}
      <button className="btn btn-primary">
        <i className="fa fa-arrow-circle-right"></i> CSV Import
      </button>{' '}
      <button className="btn btn-info">
        <i className="fa fa-arrow-circle-down"></i> CSV Export
      </button>{' '}
      <hr />
      <GeneralListComponent
        link={id => `/pim/configuration/${id}`}
        selectable={false}
        title="Attributes"
        columns={columns}
        items={items.data.list}
        meta={items.meta}
        errors={null}
        loaded={true}
        btnDelete={true}
      />
    </div>
  );
}
