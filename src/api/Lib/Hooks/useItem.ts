import { Data, DataItem, getId, Item, ItemManager } from "../Item";
import { match } from "react-router";
import { useEffect, useState } from "react";
import { MainComponentInterface } from "../../datalist";
import { getIdFromUrl } from "../../category";

export const useItem = function<T extends Data>(
  entity: ItemManager<T>,
  param?: string | match<{ id: string }>,
  getById: boolean = false
) {
  const [id, setId] = useState(getIdFromUrl(param));

  const [created, setCreated] = useState(id !== null);

  const [loaded, setLoaded] = useState(id === null);

  const [item, setItem] = useState<DataItem<T>>(entity.entity.getItem());

  const [errors, setErrors] = useState();

  const [redirect, setRedirect] = useState("");

  localStorage.clear();

  // const setCache = function<T extends Data>(item: DataItem<T>){
  //   localStorage.setItem(item.data.id as string, JSON.stringify( item) );
  //   setItem(item);
  // }

  // const Manager = new Item<T>(entity, setErrors, setLoaded, loaded, setItem, created, setCreated);
  const Manager = new Item<T>(
    entity,
    setErrors,
    setLoaded,
    loaded,
    setItem,
    created,
    setCreated
  );

  const getCache = function(id: string) {
    let str = localStorage.getItem(id);
    return str ? JSON.parse(str) : false;
  };

  useEffect(() => {
    if (!loaded) {
      if (id) {
        let cached = getCache(id);

        if (!getById && cached) {
          setItem(cached);
        } else {
          if (getById) {
            Manager.GetById(id);
          } else {
            Manager.Get(id);
          }
        }
      }
      setLoaded(true);
    }
  }, [param, id, loaded, getById, Manager]);

  // useEffect(() => {
  //   if (!loaded) {
  //     if(id){
  //       Manager.Get(id);
  //     }else{
  //       setItem(entity.entity.getItem())
  //     }
  //     setCreated(id !== null);
  //     setLoaded(true);
  //   }
  // }, [id]);

  useEffect(() => {
    if (getIdFromUrl(param) && !created) {
      setLoaded(false);
      setId(getIdFromUrl(param));
    }

    if (!getIdFromUrl(param) && created) {
      setLoaded(false);
      setId(getIdFromUrl(param));
    }
  }, [created, param]);

  useEffect(() => {
    if (loaded && !created && getId(item.data.id)) {
      setRedirect(entity.entity.getLink(item.data));
    }
  }, [created, entity.entity, item, loaded]);

  const save = function<T>(e: any) {
    setLoaded(true);
  };

  const onSave = (item: T | any) => {
    if (!created) {
      Manager.Create(item as T);
    } else {
      console.log(item);
      Manager.Update(item as T);
    }
  };
  const onCancel = (item: T) => {};
  const onError = (item: T) => {};
  const onChange = (item: T) => {};

  const data: MainComponentInterface<T> = {
    item: item.data,
    onChange,
    onSave,
    onCancel,
    onError,
    errors,
    loaded,
    created
  };

  return {
    item,
    setItem,
    setLoaded,
    setId,
    loaded,
    onChange,
    errors,
    setErrors,
    created,
    setCreated,
    save,
    redirect,
    Manager,
    data
  };
};
