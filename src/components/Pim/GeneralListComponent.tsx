import {
  Attribute,
  ListCriteriaInterface,
  ListCriteriaModel,
  MetaInterface
} from "../../api/attribute";
import React, { useEffect, useState } from "react";
import {
  Convert,
  MainComponentInterface,
  MainListComponentInterface,
  MultiLingualText
} from "../../api/datalist";
import { Link } from "react-router-dom";
// import "react-table/react-table.css";
import { useTable, Column, usePagination, useRowState } from "react-table";
import {
  UsePaginationInstanceProps,
  UsePaginationOptions,
  UsePaginationState
} from "react-table";
import { object } from "prop-types";
import { LangFlags } from "../../api/utils";
import GeneralIcon from "../../assets/images/landing/shattered.png";
import { Spinner } from "../Common/Spinner";
import ProductItemComponent from "./ProductItemComponent";

interface ITable<T extends object> {
  columns: Column<T>[];
  data: T[];
}

declare module "react-table" {
  export interface TableOptions<D extends object>
    extends UsePaginationOptions<D> {}

  export interface TableInstance<D extends object = {}>
    extends UsePaginationInstanceProps<D> {}

  export interface TableState<D extends object = {}>
    extends UsePaginationState<D> {}
}

// type GeneralListComponentType<T extends object> = MainListComponentInterface<T>;

// const GeneralListComponent = (props :any)=>{};

// export type GeneralListComponent<D>: React.FC<MainListComponentInterface<D>>
declare module "./GeneralListComponent" {
  // export interface
}
// export function GeneralListComponent <T>(props : MainListComponentInterface<Data<T>,object>):React.FC<T>;

export interface GeneralListComponentInterface<T, C extends object = {}, V  = {}>
  extends MainListComponentInterface<T, C> {
  title: string;
  selectable: boolean;
  link: { (data: any, id?: string): string };
  nameField?: string;
  idField?: string;
  iconField?: string;
  meta: MetaInterface;
  firstColumn?: boolean;
  onPageChange?: { (page: number): void };
  onPerPageChange?: { (perPage: number): void };
  onCriteriaChange?: { (criteria: ListCriteriaInterface): void };
  onPageItemChange?: { (item: V): void };
  deletedAtField?: keyof T;
  header?: boolean;
  customBtn?: { (item: T): JSX.Element }[];
}

export default function GeneralListComponent<T, C extends object, V = {}>(
  props: GeneralListComponentInterface<T, C, V>
) {
  // export const GeneralListComponent:React.FC<Mai/**/nListComponentInterface<Data<any>,object>> = props => {

  // console.log(props.items);
  const {
    btnDelete,
    btnEdit,
    btnSelect,
    title,
    onAdd,
    onDelete,
    selectable,
    link,
    onSelect,
    ...rest
  } = props;
  const idField = typeof props.idField !== "undefined" ? props.idField : "_id";
  const [select, setSelect] = useState("");
  const [firstColumn, setFirstColumn] = useState(
    Convert.toBool(props.firstColumn)
  );

  const customBtn =
    typeof props.customBtn !== "undefined" ? props.customBtn : [];

  const deletedAtField =
    typeof props.deletedAtField !== "undefined"
      ? props.deletedAtField
      : "deletedAt";

  const [meta, setMeta] = useState<MetaInterface>(props.meta);

  let tmp: { page?: number; perPage?: number } = {};

  tmp.page = props.meta.page;

  if (props.meta.perPage > 0) {
    tmp.perPage = props.meta.perPage;
  }

  const [criteria, setCriteria] = useState(
    ListCriteriaModel(tmp as ListCriteriaInterface)
  );

  const isDeleted = (item: T | any): boolean => {
    return typeof item[deletedAtField] !== "undefined" && item[deletedAtField];
  };

  const [loaded, setLoaded] = useState(props.loaded);
  useEffect(() => {
    setLoaded(props.loaded);
  }, [props.loaded]);

  const onCriteriaChange =
    typeof props.onCriteriaChange !== "undefined"
      ? props.onCriteriaChange
      : function(criteria: ListCriteriaInterface) {
          gotoPage(criteria.page);
        };

  const pagination = !(
    typeof props.pagination !== "undefined" && !props.pagination
  );
  const header = !(typeof props.header !== "undefined" && !props.header);

  const cols: Column<any>[] = [];
  cols.push({
    Header: "ID",
    accessor: function(originalRow: any) {
      // console.log(originalRow['_id']);
      // console.log(originalRow['_id']);
      if (typeof originalRow["_id"] === "object") {
        return originalRow["_id"]["$oid"];
      } else {
        return originalRow["_id"];
      }
    },
    id: "id",
    show: false
  });

  if (!firstColumn) {
    if (selectable) {
      cols.push({
        accessor: "_id",
        id: "select",
        show: true,
        Header: "Name",
        Cell: function({ ...cell }) {
          const value = cell.row.original._id;
          return (
            <label className="input-group mb-0">
              <input
                type="radio"
                key={value}
                value={value}
                checked={select === value}
                onChange={e => {
                  setSelect(value);
                  onSelect && onSelect(value, cell.row.original);
                }}
              />
              <span className="p-2">{cell.row.original.name}</span>
            </label>
          );
        }
      });
    } else {
      cols.push({
        accessor: "_id",
        id: "select",
        show: true,
        Header: "Name",
        minWidth: 20,
        Cell: function({ ...cell }) {
          const value = cell.row.original._id;

          return (
            <div className="d-flex align-items-center">
              {typeof props.iconField !== "undefined" && (
                <div className="border d-inline-block rounded-lg overflow-hidden">
                  <img
                    height="50"
                    src={
                      cell.row.original[props.iconField]
                        ? cell.row.original[props.iconField]
                        : GeneralIcon
                    }
                  />
                </div>
              )}
              <div className="d-inline-block">
                {isDeleted(cell.row.original) && (
                  <span className="p-2 font-weight-bolder">
                    {cell.row.original.name}
                  </span>
                )}
                {!isDeleted(cell.row.original) && (
                  <Link to={link(cell.row.original, value)}>
                    <span className="p-2 font-weight-bolder">
                      {cell.row.original.name}
                    </span>
                  </Link>
                )}
              </div>
            </div>
          );
        }
      });
    }
    if (typeof props.nameField !== "undefined") {
      cols.push({
        Header: "Title",
        Cell: function({ ...cell }) {
          if (typeof props.nameField !== "undefined") {
            const value = Convert.toMLText(cell.row.original[props.nameField]);
            return (
              <div className="d-inline-block">
                <div className="p-1">
                  <img src={LangFlags.fa} alt="" />
                  <span className="pl-2">{value.fa}</span>
                </div>
                <div className="p-1">
                  <img src={LangFlags.en} alt="" />
                  <span className="pl-2">{value.en}</span>
                </div>
              </div>
            );
          }
        }
      });
    }
  }

  const columns: object[] = cols.concat(
    typeof props.columns !== "undefined" ? props.columns : []
  );
  //
  // <input type="radio" key={cell.cell.value} value={cell.cell.value} checked={select === cell.cell.value} onChange={e=>{
  //     setSelect(e.target.value)
  //     onSelect && onSelect(e.target.value as string)
  // }} />

  if (btnEdit || btnDelete || btnSelect || true) {
    columns.push({
      Header: "Action",
      accessor: "_id",
      Cell: function({ ...cell }) {
        const value = cell.row.original._id;
        return (
          <>
            {!isDeleted(cell.row.original) && btnEdit && (
              <Link
                className="btn btn-primary btn-mini mr-1"
                to={link(cell.row.original, value)}
              >
                <i className="fa fa-edit" />
              </Link>
            )}
            {!isDeleted(cell.row.original) && btnDelete && (
              <button
                className="btn btn-danger btn-mini"
                onClick={e => onDelete && onDelete(cell.cell.value)}
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
            {!isDeleted(cell.row.original) && btnSelect && (
              <button className="btn btn-outline-primary btn-mini">
                <i className="fa fa-check"></i>
              </button>
            )}
            {customBtn.map(el => el(cell.row.original))}
          </>
        );
      },
      id: "actions",
      show: true
    });
  }
  const [data, setData] = useState((typeof props.items !== "undefined"
    ? props.items
    : [{}]) as C[]);

  const calcTotalPage = function(perPage: number, total: number) {
    return Math.ceil(total / perPage);
  };
  const [totalPage, setTotalPage] = useState(
    calcTotalPage(props.meta.perPage, props.meta.total)
  );

  const updateMyData = function() {};

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page, // Instead of using 'rows', we'll use page,
    // which has only the rows for the active page

    // The rest of these things are super handy, too ;)
    canPreviousPage,
    canNextPage,
    pageOptions,
    pageCount,
    gotoPage,
    nextPage,
    previousPage,
    setPageSize,
    // state: { pageIndex, pageSize },
    state: { pageIndex, pageSize },
    setState
  } = useTable<C>(
    {
      columns,
      data,
      initialState: {
        pageIndex: meta.page,
        pageSize: meta.perPage
      },
      pageCount: totalPage,
      manualPagination: true // Tell the usePagination
    },
    usePagination
  );

  useEffect(() => {
    setData((typeof props.items !== "undefined" ? props.items : [{}]) as C[]);
  }, [props.items]);

  useEffect(() => {
    setData(data);
  }, [data, select]);

  useEffect(() => {
    // setPageSize(props.meta.perPage)
    // setPageSize(props.meta.perPage)
    // setState('pageIndex',props.meta.page);
    setTotalPage(calcTotalPage(props.meta.perPage, props.meta.total));
  }, [meta, props.meta.perPage, props.meta.total]);

  useEffect(() => {
    setMeta(props.meta);
  }, [props.meta]);

  useEffect(() => {
    setPageSize(meta.perPage);
    gotoPage(meta.page - 1);

    let tmp: { page?: number; perPage?: number } = {};

    tmp.page = meta.page;

    if (meta.perPage > 0) {
      tmp.perPage = meta.perPage;
    }

    setCriteria({
      ...criteria,
      ...tmp
    });
    // setCriteria({...criteria, ...{page: meta.page}})
  }, [gotoPage, meta, setPageSize]);

  useEffect(() => {
    // setPageSize(props.meta.perPage)
    // setPageSize(props.meta.perPage)
    // setState('pageIndex',props.meta.page);

    setTotalPage(calcTotalPage(props.meta.perPage, props.meta.total));
  }, [props.meta.perPage, props.meta.total]);

  // useEffect(() => {
  //   if(pageSize > 0){
  //
  //   typeof onPerPageChange !== 'undefined' && onPerPageChange(pageSize);
  //   }
  // }, [pageSize]);

  const handlePageChange = function(page_number: number) {
    let tmp: ListCriteriaInterface;

    if (typeof pageCount !== "undefined") {
      if (page_number > pageCount) {
        page_number = pageCount;
      }

      if (page_number < 1) {
        page_number = 1;
      }

      tmp = { ...criteria, ...{ page: page_number } };
      setCriteria(tmp);
      onCriteriaChange(tmp);
    }
  };

  const handlePerPageChange = function(per_page: number) {
    let tmp: ListCriteriaInterface;

    if (typeof pageCount !== "undefined") {
      setCriteria({ ...criteria, ...{ perPage: per_page } });
      tmp = { ...criteria, ...{ perPage: per_page } };
      setCriteria(tmp);
      onCriteriaChange(tmp);
    }
  };

  // useEffect(() => {
  //
  //   if(typeof onPageChange !== 'undefined'){
  //     onPageChange(pageIndex + 1 )
  //   }
  //
  // }, [pageIndex]);

  // Render the UI for your table
  return (
    <div className=" ">
      <div className="border-left-right border-top-bottom rounded-lg">
        {/*<pre>{JSON.stringify({*/}
        {/*  pageSize,*/}
        {/*  pageCount,*/}
        {/*  pageOptions,*/}
        {/*  criteria*/}
        {/*}, null, 2)}</pre>*/}

        <table
          {...getTableProps()}
          className="table table-borderless  table-hover toggle-arrow-tiny mb-0"
        >
          <thead className="bg-muted">
            {header && (
              <tr>
                <th colSpan={columns.length}>
                  <h3 className="text-black-50 pl-3">{title}</h3>
                </th>
              </tr>
            )}
            {headerGroups.map(headerGroup => (
              <tr {...headerGroup.getHeaderGroupProps()} className="bg-light">
                {headerGroup.headers.map(column => (
                  <th {...column.getHeaderProps()}>
                    {column.render("Header")}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()}>
            {!loaded && (
              <tr>
                <td colSpan={columns.length}>
                  <Spinner loaded={loaded}></Spinner>
                </td>
              </tr>
            )}
            {loaded &&
              page.map((row, i) => {
                prepareRow(row);
                return (
                  <tr
                    {...row.getRowProps()}
                    className={
                      isDeleted(row.original) ? "bg-muted deactive" : ""
                    }
                  >
                    {row.cells.map(cell => {
                      return (
                        <td {...cell.getCellProps()}>{cell.render("Cell")}</td>
                      );
                    })}
                  </tr>
                );
              })}
            {loaded && page.length === 0 && (
              <tr>
                <td colSpan={columns.length}>
                  <span>No Items Found.</span>
                </td>
              </tr>
            )}
          </tbody>

          {pagination && (
            <tfoot className="bg-light">
              <tr>
                <td colSpan={columns.length}>
                  <div className="row pt-2">
                    <div className="col-4 text-left">
                      <span>
                        Page{" "}
                        <strong>
                          {pageIndex ? pageIndex + 1 : 1} of{" "}
                          {pageOptions.length > 0 ? pageOptions.length : 1}
                        </strong>{" "}
                        <span className="ml-2">
                          ({meta.total} Items Found )
                        </span>{" "}
                      </span>
                    </div>
                    <div className="col-4 text-center">
                      <div className="d-inline-block">
                        <ul className="pagination mb-0 ">
                          <li
                            className={
                              "footable-page-arrow" && !canPreviousPage
                                ? " disabled"
                                : ""
                            }
                          >
                            <a
                              data-page="first"
                              onClick={() => handlePageChange(0)}
                            >
                              «
                            </a>
                          </li>
                          <li
                            className={
                              "footable-page-arrow" && !canPreviousPage
                                ? " disabled"
                                : ""
                            }
                          >
                            <a
                              data-page="prev"
                              onClick={() => handlePageChange(pageIndex)}
                            >
                              ‹
                            </a>
                          </li>

                          {pageIndex < pageOptions.length && pageIndex > 2 && (
                            <li className={"footable-page"}>
                              <a
                                data-page="next"
                                onClick={() => handlePageChange(pageIndex - 1)}
                              >
                                {pageIndex - 1}
                              </a>
                            </li>
                          )}

                          {pageIndex < pageOptions.length && pageIndex > 0 && (
                            <li className={"footable-page"}>
                              <a
                                data-page="next"
                                onClick={() => handlePageChange(pageIndex)}
                              >
                                {pageIndex}
                              </a>
                            </li>
                          )}

                          {/*Current*/}
                          <li className={"footable-page active"}>
                            <a onClick={() => {}}>
                              {pageIndex < pageOptions.length
                                ? pageIndex + 1
                                : pageOptions.length > 0
                                ? pageOptions.length
                                : 1}
                            </a>
                          </li>

                          {pageIndex <= pageOptions.length &&
                            pageIndex < pageOptions.length - 1 && (
                              <li className={"footable-page"}>
                                <a
                                  data-page="next"
                                  onClick={() =>
                                    handlePageChange(pageIndex + 2)
                                  }
                                >
                                  {pageIndex + 2}
                                </a>
                              </li>
                            )}

                          {pageIndex <= pageOptions.length &&
                            pageIndex < pageOptions.length - 2 && (
                              <li className={"footable-page"}>
                                <a
                                  data-page="next"
                                  onClick={() =>
                                    handlePageChange(pageIndex + 3)
                                  }
                                >
                                  {pageIndex + 3}
                                </a>
                              </li>
                            )}

                          <li
                            className={
                              "footable-page-arrow" && !canNextPage
                                ? " disabled"
                                : ""
                            }
                          >
                            <a
                              data-page="next"
                              onClick={() => handlePageChange(pageIndex + 2)}
                            >
                              {/*<a data-page="next" onClick={() => nextPage()}>*/}
                              ›
                            </a>
                          </li>
                          <li
                            className={
                              "footable-page-arrow" && !canNextPage
                                ? " disabled"
                                : ""
                            }
                          >
                            <a
                              data-page="last"
                              onClick={() => handlePageChange(pageCount!)}
                            >
                              »
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-4 text-right">
                      <select
                        className=""
                        value={pageSize}
                        onChange={e => {
                          handlePerPageChange(Number(e.target.value));
                        }}
                      >
                        {[5, 10, 20, 30, 40, 50].map(psize => (
                          <option key={psize} value={psize}>
                            Show {psize}
                          </option>
                        ))}
                      </select>{" "}
                      {/*      <span>*/}
                      {/*  | Go to page:{' '}*/}
                      {/*          <input*/}
                      {/*              type="number"*/}
                      {/*              defaultValue={'' + pageIndex + 1}*/}
                      {/*              onChange={e => {*/}
                      {/*                  const page = e.target.value ? Number(e.target.value) - 1 : 0*/}
                      {/*                  gotoPage(page)*/}
                      {/*              }}*/}
                      {/*              style={{ width: '100px' }}*/}
                      {/*          />*/}
                      {/*</span>{' '}*/}
                    </div>
                  </div>
                </td>
              </tr>
            </tfoot>
          )}
        </table>
        {/*
        Pagination can be built however you'd like.
        This is just a very basic UI implementation:
      */}

        {/*      <br/>*/}
        {/*  <pre>*/}
        {/*  <code>*/}
        {/*    {JSON.stringify(*/}
        {/*        {*/}
        {/*            pageIndex,*/}
        {/*            pageSize,*/}
        {/*            pageCount,*/}
        {/*            canNextPage,*/}
        {/*            canPreviousPage,*/}
        {/*        },*/}
        {/*        null,*/}
        {/*        2*/}
        {/*    )}*/}
        {/*  </code>*/}
        {/*</pre>*/}
      </div>
    </div>
  );
}
// export default function GeneralListComponent <T extends object>({ columns, data }: ITable<T>) {
// Use the state and functions returned from useTable to build your UI
