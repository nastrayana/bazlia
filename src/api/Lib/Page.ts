import {IdObject} from './Item';
import {Convert} from "../datalist";
import {AttributeInterface, ItemScope} from "../attribute";



export interface PageFilterInterface<T, V extends keyof T = keyof T> {
  key: V;
  value: T[V];
}

export interface PageInterface<T, V> {
  page: number;
  perPage: number;
  filters?: PageFilterInterface<T, keyof T>[];
  item?: V
}

export const PageModel = function<T, V>(item: PageInterface<T,V>): PageInterface<T,V> {

  let model:PageInterface<T,V> = {} as PageInterface<T,V>;

  model.page = item.page;

  model.perPage = item.perPage;

  if(typeof item.filters !== 'undefined'){

    model.filters = Convert.toArrayObject<PageFilterInterface<T,keyof T>>(PageFilterModel, item.filters);

  }

  if(typeof item.item !== 'undefined'){

    model.item = item.item;

  }


  return model;
};

export const PageFilterModel = function<T, P extends keyof T>(item: PageFilterInterface<T, P>): PageFilterInterface<T,P> {

  let model:PageFilterInterface<T,P> = {} as PageFilterInterface<T,P>;

  model.key = item.key;

  model.value = item.value;

  return model;
};

// export const PageFilterKeyValueModel = function<T, K extends keyof T = keyof T>(k: K, v: T[typeof k]): PageFilterInterface<T, K> {
//
//   let model:PageFilterInterface<T, K> = {} as PageFilterInterface<T, K>;
//
//   model.key = k;
//
//   model.value = v;
//
//   return model;
// };

