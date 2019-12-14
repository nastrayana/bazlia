import { Data, DataItem, Item, ItemManager } from "../Item";
import { match } from "react-router";
import { useEffect, useState } from "react";
import { changePartial, MainComponentInterface } from "../../datalist";

export const useRelation = function<T extends Data>(
  entity: ItemManager<T>,
  param?: string | match<{ id: string }>
) {
  const [id, setId] = useState(getGeneralId(param) || "");

  const [created, setCreated] = useState(id !== null);

  const [loaded, setLoaded] = useState(id === null);

  const [item, setItem] = useState(entity.entity.getItem() as any);

  const [errors, setErrors] = useState();

  const setCache = function<T extends Data>(item: DataItem<T>) {
    localStorage.setItem(item.data.id as string, JSON.stringify(item));
    setItem(item);
  };

  const Manager = new Item<T>(
    entity,
    setErrors,
    setLoaded,
    loaded,
    setCache as any,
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

        if (cached) {
          console.log();

          setItem(
            Manager.manager.entity.getItem({
              data: {
                content: { data: Manager.manager.mapper(cached.data) },
                type: "relation"
              }
            })
          );
        } else {
          Manager.GetById(id);
        }
      }
      setLoaded(true);
    }
  }, [param, id, loaded, Manager]);

  useEffect(() => {
    if (param && !created) {
      setLoaded(false);
    }

    if (!param && created) {
      setLoaded(false);
    }
  }, [created, param]);

  const save = function<T>(e: any) {
    setLoaded(true);
  };

  const onSave = (item: T) => {
    Manager.Create(item as any);
  };
  const onCancel = (item: T) => {};
  const onError = (item: T) => {};

  const onChange = (it: T) => {
    // console.log(it);
    setItem(changePartial(item, it, entity.mapper));
  };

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
    loaded,
    setId,
    onChange,
    errors,
    setErrors,
    created,
    setCreated,
    save,
    data
  };
};

const getGeneralId = function<T extends { id: string }>(
  param?: string | match<T>
): string | null {
  if (typeof param !== "undefined") {
    if (typeof param !== "string") {
      /**
       * @typedef param:match
       */
      if (
        typeof param.params !== "undefined" &&
        typeof param.params.id !== "undefined"
      ) {
        return param.params.id;
      }
    } else {
      return param;
    }
  }

  return null;
};
