import { Data, Item, ItemManager } from "../Item";
import { Column } from "react-table";
import { useEffect, useState } from "react";
import { ListCriteriaInterface } from "../../attribute";
import { GeneralListComponentInterface } from "../../../components/Pim/GeneralListComponent";
import { Convert } from "../../datalist";
import {PageFilterInterface, PageFilterModel, PageModel, PageSortInterface, PageSortModel} from "../Page";
import {instanceOf} from "prop-types";

export interface UseItemListPropsInterface<T,V> {

  title: string;
  link: { (id: string, data: any): string };
  nameField?: string;
  idField?: string;
  iconField?: string;
  columns: Column<any>[];
  selectable?: boolean;
  page?: number;
  perPage?: number;
  pageItem?: V;
  filters?: PageFilterInterface<T, keyof T>;
  sort?: PageSortInterface<T, keyof T>[];
  btnDelete?: boolean;
}
export const useItemList = function<
  T extends Data,
  V
>(props: UseItemListPropsInterface<T, V>, entity: ItemManager<T, V>, lazy: boolean = false) {
  const btnDelete =
    typeof props.btnDelete !== "undefined" ? props.btnDelete : true;

  const [page, setPage] = useState(
    typeof props.page !== "undefined" ? props.page : 1
  );

  const [perPage, setPerPage] = useState(
    typeof props.perPage !== "undefined" ? props.perPage : 20
  );

  const [filters, setFilters] = useState<PageFilterInterface<T, keyof T>>(


      PageFilterModel(typeof props.filters !== "undefined" ? props.filters : {} as PageFilterInterface<T, keyof T> )

  );

  const [sort, setSort] = useState<PageSortInterface<T, keyof T>[]>(

      Convert.toArrayObject<PageSortInterface<T, keyof T>>(
          PageSortModel, typeof props.sort !== "undefined" ? props.sort : [{} as PageSortInterface<T, keyof T>]
      )

  );

  const [pageItem, setPageItem] = useState<V>(
    typeof props.pageItem !== "undefined" ? props.pageItem : {} as V
  );



  // const [sort, setSort] = useState(typeof props.sort !== 'undefined' ? props.sort  : 20);

  const [loaded, setLoaded] = useState(false);

  const [lazyLoaded, setLazyLoaded] = useState(!lazy);

  const [items, setItems] = useState(entity.entity.getList());

  const [errors, setErrors] = useState();

  const Manager = new Item<T, V>(entity, setErrors, setLoaded, loaded);

  const getList = function() {
    console.log(!loaded, lazyLoaded);
    if (!loaded && lazyLoaded) {
      Manager.List(
        PageModel({
          page: page,
          perPage: perPage,
          filters: filters,
          item: pageItem,
          sort: sort,

        }),
        setItems
      );
    }

  };

  useEffect(() => {
    getList();
  }, [props]);


  useEffect(() => {
    setLoaded(false);
    getList();
    console.log(page, perPage);
  }, [page, perPage, lazyLoaded, pageItem, filters, sort]);

  const reload = function() {
    if (loaded) {
      setLoaded(false);
      getList();
    }
  };

  const load = function() {
    setLazyLoaded(true);
    setLoaded(false);
    getList();
  };

  const onCriteriaChange = function(criteria: ListCriteriaInterface) {
    if (page !== criteria.page || perPage !== criteria.perPage) {
      setPage(criteria.page);
      setPerPage(criteria.perPage);
      setLoaded(false);
      getList();
    }
  };

  const onDelete: (e: T | string) => void = function(e) {
    if (typeof e === "string") {
      Manager.Delete(e);
    }
  };

  const data: GeneralListComponentInterface<T,{},V> = {
    link: entity.entity.getLink,
    selectable: Convert.toBool(props.selectable),
    title: props.title,
    columns: props.columns,

    items: items.data.list,
    // perPage={items.meta.perPage}
    errors: errors,
    loaded: loaded,
    btnDelete: btnDelete,
    onDelete: onDelete,
    nameField: props.nameField as keyof T,
    idField: props.idField as keyof T,

    onFiltersChange: setFilters,
    onPageChange: setPage,
    onSortChange: setSort,
    onPageItemChange: setPageItem,
    onPerPageChange: setPerPage,
    onCriteriaChange: onCriteriaChange,
    meta: items.meta
  };

  return {
    items,
    setItems,
    setLoaded,
    setPageItem,
    pageItem,
    loaded,
    errors,
    setErrors,
    data,
    reload,
    load,
    setLazyLoaded
  };
};
