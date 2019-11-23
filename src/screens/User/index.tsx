import React, { useState } from 'react';

import Input from 'components/Input';

import icon from 'assets/images/svg/mobile.svg';

import 'styles/general.scss';

import { BootstrapTable, TableHeaderColumn } from 'react-bootstrap-table';
import { Link } from 'react-router-dom';

interface IUserItems {
  [key: string]: string;
}
export default function Users() {
  const [cols, setCols] = useState([
    {
      name: 'firstName',
      title: 'First Name',
      key: 'firstName',
      sortable: true,
    },
    {
      name: 'lastName',
      title: 'Last Name',
      key: 'lastName',
      sortable: true,
    },
  ]);

  function hello() {}

  const [items, setItems] = useState([
    {
      id: 1,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash',
      lastName: 'Salavati',
    },
    {
      id: 2,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash1',
      lastName: 'Salavati1',
    },
    {
      id: 3,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 4,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 5,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 6,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 3,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 3,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 3,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 3,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 3,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 3,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 3,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 3,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 3,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
    {
      id: 3,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash2',
      lastName: 'Salavati2',
    },
  ]);

  return (
    <div className="ibox-content m-b-sm border-bottom ">
      <BootstrapTable
        data={items}
        selectRow={{ mode: 'checkbox', clickToExpand: true }}
        pagination
        search
        tableContainerClass="table table-striped-expandable  toggle-arrow-tiny"
        tableHeaderClass="mb-0"
        expandableRow={row => {
          return row.id > 2;
        }}
        options={{
          onExpand() {
            'hello';
          },
          deleteBtn(onClick: (e: React.MouseEvent<any>) => void) {
            return (
              <button className="btn btn-danger">
                <i className="fa fa-remove"></i> Remove
              </button>
            );
          },
        }}
        expandComponent={row => <div>{row.id}</div>}
        trClassName={(row, index) => {
          return 'row-expandable ' + ((index + 1) % 2 == 0 ? 'even' : 'odd');
        }}
        deleteRow={true}
        insertRow={true}
      >
        <TableHeaderColumn columnClassName="" className="position-static align-middle text-center" dataField="id" isKey>
          ID
        </TableHeaderColumn>
        <TableHeaderColumn
          columnClassName="col-3"
          className="col-3 position-static"
          dataSort={true}
          filter={{ type: 'TextFilter' }}
          dataField="firstName"
        >
          First Name
        </TableHeaderColumn>
        <TableHeaderColumn
          columnClassName="col-3"
          expandable={true}
          className="col-3 position-static"
          dataSort={true}
          filter={{ type: 'TextFilter' }}
          dataField="lastName"
        >
          Last Name
        </TableHeaderColumn>
        <TableHeaderColumn
          columnClassName="col-3"
          expandable={true}
          className="col-3 position-static"
          dataFormat={(cell, row) => (
            <div>
              <Link to={'/user/' + row.id} className="btn btn-primary btn-mini btn-delete">
                <i className="fa fa-edit"></i>
              </Link>
            </div>
          )}
        >
          Action
        </TableHeaderColumn>
      </BootstrapTable>
      {/*<table className="table table-striped  toggle-arrow-tiny" data-page-size="15">*/}
      {/*    <thead>*/}
      {/*        <tr>*/}
      {/*            {cols.map(col=>*/}
      {/*                <th>*/}
      {/*                    <a href="">*/}
      {/*                        {col.sortable &&*/}
      {/*                        <i className="fa fa-sort" />*/}
      {/*                        }*/}
      {/*                        {col.title}*/}
      {/*                    </a>*/}
      {/*                </th>*/}
      {/*            )}*/}
      {/*        </tr>*/}
      {/*    </thead>*/}
      {/*    <tbody>*/}
      {/*    {items.map((item,index)=>*/}
      {/*        <tr>*/}
      {/*            {cols.map(col=>*/}
      {/*                <td>*/}
      {/*                    {item[col.name as keyof object]}*/}
      {/*                </td>*/}
      {/*            )}*/}
      {/*        </tr>*/}
      {/*    )}*/}
      {/*    </tbody>*/}
      {/*    <tfoot>*/}
      {/*    <tr>*/}
      {/*        <td colSpan={cols.length}>*/}

      {/*        </td>*/}
      {/*    </tr>*/}
      {/*    </tfoot>*/}
      {/*</table>*/}
    </div>
  );
}

export function User() {
  const [cols, setCols] = useState([
    {
      name: 'firstName',
      title: 'First Name',
      key: 'firstName',
      sortable: true,
    },
    {
      name: 'lastName',
      title: 'Last Name',
      key: 'lastName',
      sortable: true,
    },
  ]);

  function hello() {}

  const [items, setItems] = useState([
    {
      id: 1,
      name: 'test1',
      title: 'Test 1',
      firstName: 'Siavash',
      lastName: 'Salavati',
    },
  ]);

  return (
    <div className="ibox-content m-b-sm border-bottom ">
      <BootstrapTable
        data={items}
        selectRow={{ mode: 'checkbox', clickToExpand: true }}
        pagination
        search
        tableContainerClass="table table-striped-expandable  toggle-arrow-tiny"
        tableHeaderClass="mb-0"
        expandableRow={row => {
          return row.id > 2;
        }}
        options={{
          onExpand() {
            'hello';
          },
          deleteBtn(onClick: (e: React.MouseEvent<any>) => void) {
            return (
              <button className="btn btn-danger">
                <i className="fa fa-remove"></i> Remove
              </button>
            );
          },
        }}
        expandComponent={row => <div>{row.id}</div>}
        trClassName={(row, index) => {
          return 'row-expandable ' + ((index + 1) % 2 == 0 ? 'even' : 'odd');
        }}
        deleteRow={true}
        insertRow={true}
      >
        <TableHeaderColumn columnClassName="" className="position-static align-middle text-center" dataField="id" isKey>
          ID
        </TableHeaderColumn>
        <TableHeaderColumn
          columnClassName="col-3"
          className="col-3 position-static"
          dataSort={true}
          filter={{ type: 'TextFilter' }}
          dataField="firstName"
        >
          First Name
        </TableHeaderColumn>
        <TableHeaderColumn
          columnClassName="col-3"
          expandable={true}
          className="col-3 position-static"
          dataSort={true}
          filter={{ type: 'TextFilter' }}
          dataField="lastName"
        >
          Last Name
        </TableHeaderColumn>
        <TableHeaderColumn
          columnClassName="col-3"
          expandable={true}
          className="col-3 position-static"
          dataFormat={(cell, row) => (
            <div>
              <Link to={'/user/' + row.id} className="btn btn-primary btn-mini btn-delete">
                <i className="fa fa-edit"></i>
              </Link>
            </div>
          )}
        >
          Action
        </TableHeaderColumn>
      </BootstrapTable>
      {/*<table className="table table-striped  toggle-arrow-tiny" data-page-size="15">*/}
      {/*    <thead>*/}
      {/*        <tr>*/}
      {/*            {cols.map(col=>*/}
      {/*                <th>*/}
      {/*                    <a href="">*/}
      {/*                        {col.sortable &&*/}
      {/*                        <i className="fa fa-sort" />*/}
      {/*                        }*/}
      {/*                        {col.title}*/}
      {/*                    </a>*/}
      {/*                </th>*/}
      {/*            )}*/}
      {/*        </tr>*/}
      {/*    </thead>*/}
      {/*    <tbody>*/}
      {/*    {items.map((item,index)=>*/}
      {/*        <tr>*/}
      {/*            {cols.map(col=>*/}
      {/*                <td>*/}
      {/*                    {item[col.name as keyof object]}*/}
      {/*                </td>*/}
      {/*            )}*/}
      {/*        </tr>*/}
      {/*    )}*/}
      {/*    </tbody>*/}
      {/*    <tfoot>*/}
      {/*    <tr>*/}
      {/*        <td colSpan={cols.length}>*/}

      {/*        </td>*/}
      {/*    </tr>*/}
      {/*    </tfoot>*/}
      {/*</table>*/}
    </div>
  );
}
