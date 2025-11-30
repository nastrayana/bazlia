import {IdObject} from './Item';
import {Convert} from "../datalist";
import {AttributeInterface, ItemScope} from "../attribute";



// export interface PageFilterInterface<T, V extends keyof T = keyof T> {
//   key: V;
//   value: T[V];
// }

type PageFilterType<T, V extends keyof T = keyof T> = {
  [P in V]: T[P];
}
// export interface PageFilterInterface<T, V extends keyof T = keyof T>  {
//   PageFilterType<T, V>;
// }

export type PageFilterInterface<T, V extends keyof T = keyof T> = PageFilterType<T, V>;
export interface PageSortInterface<T, V extends keyof T = keyof T> {
  id: V;
  desc: boolean;
};

export interface PageInterface<T, V> {
  page: number;
  perPage: number;
  filters?: PageFilterType<T, keyof T>;
  sort?: PageSortInterface<T, keyof T>[];
  item?: V
}

export const PageModel = function<T, V>(item: PageInterface<T,V>): PageInterface<T,V> {

  let model:PageInterface<T,V> = {} as PageInterface<T,V>;

  model.page = item.page;

  model.perPage = item.perPage;

  if(typeof item.filters !== 'undefined'){

    model.filters = PageFilterModel(item.filters);

  }

  if(typeof item.sort !== 'undefined'){

    model.sort = Convert.toArrayObject<PageSortInterface<T, keyof T>>(PageSortModel, item.sort);

  }

  console.log(model.sort);
  console.log(model.sort);

  if(typeof item.item !== 'undefined'){

    model.item = item.item;

  }


  return model;
};

export const PageFilterModel = function<T, P extends keyof T>(item: PageFilterType<T, P>): PageFilterType<T,P> {

  let model:PageFilterType<T,P> = {} as PageFilterType<T,P>;

  // model.key = item.key;

  // model.value = item.value;

  model = item;

  return model;
};

export const PageSortModel = function<T, P extends keyof T>(item: PageSortInterface<T, P>): PageSortInterface<T,P> {

  let model:PageSortInterface<T,P> = {} as PageSortInterface<T,P>;

  model.id = item.id;

  model.desc = item.desc;

  model = item;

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



export const FilterQuery = function <T>(
    filters?: Partial<T>
):string {

  let query:string = '';

  if(typeof filters === "object" &&  Object.keys(filters).length > 0){
    Object.keys(filters).forEach(function (k: any) {
      query += `&filter[${k}][like]=${filters[k as keyof Partial<T>]}`;
    })
  }


  return query;
}

export const SortQuery = function <T>(
    sort?: PageSortInterface<T, keyof T>[]
):string {

  let query:string = '';

  if(typeof sort !== "undefined" &&  sort.length > 0){
    sort.forEach(function (v: PageSortInterface<T, keyof T>) {
      query += `&sort[${v.id}]=${v.desc ? 1 : -1}`;
    })
  }

  return query;
}
