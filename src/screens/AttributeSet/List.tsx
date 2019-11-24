// @ts-ignore
import React, { useState, useEffect, HTMLProps, useReducer } from 'react';
import 'styles/general.scss';
import { Link } from 'react-router-dom';
import { AttributeSet } from '../../api/attribute-set';
import GeneralListComponent from '../../components/Pim/GeneralListComponent';
import { reducerAll } from '../../api/utils';
import CSVImporterModal from '../../components/Pim/CSVImporterModal';
import {BooleanCell, CounterCell, StatusCell} from "../../components/Common/DataTable/Cells";

export default function AttributeSetList(): any {
  const response = AttributeSet.request.list({ page: 1, perPage: 5 });

  const columns = [
    {
      Header: 'Key',
      accessor: 'key',
    },
    // {
    //   Header: 'Attribute Type',
    //   accessor: 'attrType',
    // },
    //   BooleanCell('Status', 'status'),
      CounterCell('Attributes', 'attributes'),
      StatusCell('Status', 'status'),
  ];

  const [csvimporter, setCsvImporter] = useState(false);
  const [items, setItems] = useState(AttributeSet.entity.getList());

  useEffect(() => {
    response
      .then(function(result) {
        console.log(result.data);
        const attributeSetlist = AttributeSet.entity.getList(result);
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
      <h3>Attribute-Set Management</h3>
      <p>Please fill the required fields. Key and Name are required.</p>
      <Link to={'/pim/attribute-set/create'} className="btn btn-primary btn-mini btn-delete">
        <i className="fa fa-plus"></i> Create New
      </Link>{' '}
      <button className="btn btn-primary" onClick={e => setCsvImporter(true)}>
        <i className="fa fa-arrow-circle-right"></i> CSV Import
      </button>{' '}
      <button className="btn btn-info">
        <i className="fa fa-arrow-circle-down"></i> CSV Export
      </button>{' '}
      <hr />
      <GeneralListComponent
        link={id => `/pim/attribute-set/${id}`}
        selectable={false}
        title="Attributes"
        columns={columns}
        items={items.data.list}
        meta={items.meta}
        errors={null}
        loaded={true}
        btnDelete={true}
        nameField="nameTranslations"
      />
      <CSVImporterModal onShow={e => setCsvImporter(false)} show={csvimporter} csvType="attributeSet" />
    </div>
  );
}
