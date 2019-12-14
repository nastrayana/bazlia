import { Data, Item, ItemManager } from "../Item";
import { Column } from "react-table";
import { useEffect, useState } from "react";
import { ListCriteriaInterface } from "../../attribute";
import { GeneralListComponentInterface } from "../../../components/Pim/GeneralListComponent";
import { Convert } from "../../datalist";

export const useItemList = function<
  T extends Data,
  P extends {
    title: string;
    link: { (id: string, data: any): string };
    nameField?: string;
    idField?: string;
    iconField?: string;
    columns: Column<any>[];
    selectable?: boolean;
    page?: number;
    perPage?: number;
    btnDelete?: boolean;
  }
>(props: P, entity: ItemManager<T>, lazy: boolean = false) {
  const btnDelete =
    typeof props.btnDelete !== "undefined" ? props.btnDelete : true;

  const [page, setPage] = useState(
    typeof props.page !== "undefined" ? props.page : 1
  );

  const [perPage, setPerPage] = useState(
    typeof props.perPage !== "undefined" ? props.perPage : 20
  );

  // const [sort, setSort] = useState(typeof props.sort !== 'undefined' ? props.sort  : 20);

  const [loaded, setLoaded] = useState(false);

  const [lazyLoaded, setLazyLoaded] = useState(!lazy);

  const [items, setItems] = useState(entity.entity.getList());

  const [errors, setErrors] = useState();

  const Manager = new Item<T>(entity, setErrors, setLoaded, loaded);

  const getList = useCallback(function() {
    console.log(!loaded, lazyLoaded);
    if (!loaded && lazyLoaded) {
      Manager.List(
        {
          page: page,
          perPage: perPage,
          filters: []
        },
        setItems
      );
    }
  });

  useEffect(() => {
    getList();
  }, [getList, props]);

  useEffect(() => {
    setLoaded(false);
    getList();
    console.log(page, perPage);
  }, [page, perPage, lazyLoaded, getList]);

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

  const data: GeneralListComponentInterface<T> = {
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
    nameField: props.nameField,
    idField: props.idField,

    onPageChange: setPage,
    onPerPageChange: setPerPage,
    onCriteriaChange: onCriteriaChange,
    meta: items.meta
  };

  return {
    items,
    setItems,
    setLoaded,
    loaded,
    errors,
    setErrors,
    data,
    reload,
    load,
    setLazyLoaded
  };
};
