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
import {
  useTable,
  Column,
  usePagination,
  useSortBy,
  useFilters, TableState, useRowState
} from "react-table";

import { Spinner } from "../Common/Spinner";
import {PageFilterInterface, PageSortInterface, PageSortModel} from "../../api/Lib/Page";
import Pagination from "../Common/DataTable/Pagination";
import {NameCell} from "../Common/DataTable/Cells/NameCell";
import {Data, ItemStringFieldType} from "../../api/Lib/Item";
import {MLStringCell} from "../Common/DataTable/Cells/MLStringCell";

interface ITable<T extends object> {
  columns: Column<T>[];
  data: T[];
}




// type GeneralListComponentType<T extends object> = MainListComponentInterface<T>;

// const GeneralListComponent = (props :any)=>{};

// export type GeneralListComponent<D>: React.FC<MainListComponentInterface<D>>
// export function GeneralListComponent <T>(props : MainListComponentInterface<Data<T>,object>):React.FC<T>;

export interface GeneralListComponentInterface<T, C extends object = {}, V  = {}>
  extends MainListComponentInterface<T, C> {
  title: string;
  selectable: boolean;
  link: { (data: any, id?: string): string };
  nameField?:  keyof T | string | MultiLingualText;
  idField?:  keyof T | string;
  iconField?: keyof T | string;
  meta: MetaInterface;
  firstColumn?: boolean;
  onPageChange?: { (page: number): void };
  onPerPageChange?: { (perPage: number): void };
  onCriteriaChange?: { (criteria: ListCriteriaInterface): void };
  onPageItemChange?: { (item: V): void };
  onFiltersChange?: { (item: PageFilterInterface<T, keyof T>): void };
  onSortChange?: { (item: PageSortInterface<T, keyof T>[]): void };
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
  
  const iconField: string = typeof props.iconField !== "undefined" && props.iconField  ? props.iconField as string : "";
  const nameField: string = typeof props.nameField !== "undefined" && props.nameField  ? props.nameField as string : "name";
  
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

  const onPageChange =
    typeof props.onPageChange !== "undefined"
      ? props.onPageChange
      : function(page: number) {

        };

  const onCriteriaChange =
    typeof props.onCriteriaChange !== "undefined"
      ? props.onCriteriaChange
      : function(criteria: ListCriteriaInterface) {
          gotoPage(criteria.page);
        };

  const onFiltersChange =
    typeof props.onFiltersChange !== "undefined"
      ? props.onFiltersChange
      : function(item: PageFilterInterface<T, keyof T>) {

        };

  const onPageItemChange =
    typeof props.onPageItemChange !== "undefined"
      ? props.onPageItemChange
      : function(item: V) {

        };

  const onPerPageChange =
    typeof props.onPerPageChange !== "undefined"
      ? props.onPerPageChange
      : function(perPage: number) {

        };

  const onSortChange =
    typeof props.onSortChange !== "undefined"
      ? props.onSortChange
      : function(item: PageSortInterface<T, keyof T>[]) {

        };

  const pagination = !(
    typeof props.pagination !== "undefined" && !props.pagination
  );
  const header = !(typeof props.header !== "undefined" && !props.header);

  const cols: Column<T & {_id:string, name:string} & object>[] = [];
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
        },
      });
    } else {

      cols.push(NameCell("Name", nameField, true, false, isDeleted, link, nameField, iconField ))
    }
    if (typeof nameField !== "undefined") {
      cols.push(MLStringCell("Title", nameField))
    }
  }

  const columns: Column<any>[] = cols.concat(
    typeof props.columns !== "undefined" ? props.columns as any : []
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

  const DefaultColumnFilter = (column:any) => <>column</>
  const defaultColumn = React.useMemo(
      () => ({
        // Let's set up our default Filter UI
        Filter: DefaultColumnFilter,
        disableFilters: true,
        disableSorting: true,

      } as Column<C>),
      []
  )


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

    toggleSortBy,
    preSortedRows,
    // state: { pageIndex, pageSize },
    state: { pageIndex, pageSize, sortBy, filters },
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
      manualPagination: true, // Tell the usePagination
      manualSorting:true,
      manualFilters:true,
      defaultColumn: defaultColumn as any

    },
    // useRowState,
    useFilters,
    useSortBy,
    usePagination,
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


  useEffect(()=>{

    if(Object.keys(filters).length > 0){
      let filterObject:PageFilterInterface<T, keyof T> = {} as PageFilterInterface<T, keyof T> ;
      Object.keys(filters).forEach(function (k:any) {
        filterObject[k as keyof T] = filters[k];
      })
      onFiltersChange(filterObject)
    }
  },[filters])
  useEffect(()=>{

    if(sortBy.length > 0){
      let sortObject:PageSortInterface<T, keyof T>[] = [];

      // Convert.toArrayObject<PageSortInterface<T, keyof T>>(PageSortModel, sortBy)
      sortBy.forEach(function (v: any, k:any) {

        sortObject.push(PageSortModel(v))

        // filterObject[k as keyof T] = filters[k];
      })
      onSortChange(sortObject)
    }
  },[sortBy])

  const clearSort = function () {

    onSortChange([])
  }
  const clearFilter = function () {

    onFiltersChange({} as PageFilterInterface<T, keyof T>)
  }
  return (
    <div className=" ">
      <div className="border-left-right border-top-bottom rounded-lg">
        {/*<pre>{JSON.stringify({*/}
        {/*  pageSize,*/}
        {/*  pageCount,*/}
        {/*  pageOptions,*/}
        {/*  criteria*/}
        {/*}, null, 2)}</pre>*/}
        {/*<button onClick={e=>setState(*/}
        {/*    function(old: TableState<C>){*/}
        {/*      console.log(old);*/}
        {/*      old.pageSize = 2;*/}
        {/*      return old*/}
        {/*    }, "pageSize"*/}
        {/*)}>setState</button>*/}
        {/*<button onClick={e=>toggleSortBy('key',false,false)}>toggleSortBy</button>*/}
        {/*{JSON.stringify(sortBy)}*/}
        {/*{JSON.stringify(filters)}*/}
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

                    <div {...column.getSortByToggleProps()}>
                        {!column.disableSorting &&
                          (column.canSort &&
                            column.isSorted ?
                                (
                                    column.isSortedDesc ?
                                        <i className="fa fa-sort-amount-desc"/> :
                                        <i className="fa fa-sort-amount-asc"/>
                                ) :
                                <i className="fa fa-sort"/>
                          )
                        }
                      {column.disableSorting &&

                        <i className="fa fa-sort text-muted"/>
                      }{' '}
                      {column.render("Header")}
                    </div>
                    <br/>
                    {!column.disableFilters &&
                        column.canFilter ? column.render("Filter", {clearFilter: clearFilter}) : ""
                    }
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
                        <td {...cell.getCellProps()}>
                          {cell.render("Cell")}


                        </td>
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
                      <Pagination canNextPage={canNextPage} canPreviousPage={canPreviousPage} handlePageChange={handlePageChange} pageCount={pageCount} pageIndex={pageIndex} pageOptions={pageOptions}  />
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
