import {
  changePartial,
  Convert,
  getItem,
  getList,
  ItemStatus,
  MainComponentInterface,
  ModelAttributeType,
  MultiLingualArray,
  MultiLingualText,
} from './datalist';
import instance from './index';
import {Data, DataItem, FuncSetItem, getId, IdObject, Item, ItemManager} from './Lib/Item';
import { AttributeSet, AttributeSetItem } from './attribute-set';
import {
  Attribute,
  AttributeItem,
  AttributeObject, AttributeOverrideInterface, AttributeOverrideModel,
  MetaInterface
} from './attribute';
import React, { PropsWithChildren, useEffect, useMemo, useState } from 'react';
import CategoryItemComponent from '../components/Pim/CategoryItemComponent';
import { match } from 'react-router';
import {Product, ProductItem} from "./product";
import {GeneralListComponent} from "../components/Pim/GeneralListComponent";
import {Column} from "react-table";

export interface CategoryItem extends Data {
  key: string;
  nameTranslations: MultiLingualText;
  hoverTexts: MultiLingualText;
  seoTexts: MultiLingualText;
  parentId: string;
  status: ItemStatus;
  attributeSetId: string;
  attributeSetGroup: string;
  attributesOverride: AttributeOverrideInterface[];
  commission: string;
  sort: MultiLingualText;
  icon?: string;
  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  attributeSets: CategoryAttributeSetItem[];
  attributesProcessed: AttributeObject;
  deletedAt?: string;
}

export const CategoryModel = function (item?:CategoryItem):CategoryItem {

  let val:CategoryItem = <CategoryItem>{};

  item = typeof item !== 'undefined'  ? item : val;

  if(typeof item.attributeSets === 'object' && item.attributeSets.length > 0){
    console.log(item.attributeSets[0]);
    item.attributeSetId = Convert.toStringID(item.attributeSets[0]['_id']);

    if(typeof item.attributeSetId === 'undefined'){
      item.attributeSetId = Convert.toStringID(item.attributeSets[0]['_id']);
    }

    if(typeof item.attributeSetGroup === 'undefined'){
      item.attributeSetGroup = Convert.toString(item.attributeSets[0]['group']);
    }

    if(typeof item.attributesOverride === 'undefined' || item.attributeSets[0]['attributesOverride'] != null && item.attributeSets[0]['attributesOverride'].length > 0){
      console.log(item.attributeSets[0]['attributesOverride']);
      item.attributesOverride = Convert.toArrayObject<AttributeOverrideInterface>(AttributeOverrideModel, item.attributeSets[0]['attributesOverride'])
    }
  }

  return {
    id: Convert.toStringID(item._id),
    _id: Convert.toStringID(item._id),
    name: Convert.toString(item.name),
    key: Convert.toString(item.key),
    nameTranslations: Convert.toMLText(item.nameTranslations),
    hoverTexts: Convert.toMLText(item.hoverTexts),
    seoTexts: Convert.toMLText(item.seoTexts),
    parentId: Convert.toString(item.parentId),
    status: Convert.toEnum<ItemStatus>(ItemStatus, item.status),


    attributeSetId: Convert.toStringID(item.attributeSetId),
    attributeSetGroup: Convert.toString(item.attributeSetGroup),
    attributeSets: Convert.toArray<CategoryAttributeSetItem>(item.attributeSets),
    // attributesOverride: Convert.toArrayObject<AttributeOverrideInterface>(AttributeOverrideModel, item.attributesOverride),
    attributesOverride: Convert.toArrayObject<AttributeOverrideInterface>(AttributeOverrideModel, item.attributesOverride),
    commission: Convert.toString(item.commission),
    attributesProcessed: ProductAttributesProcessedModel(item.attributesProcessed),
    sort: Convert.toMLText(item.sort),
    // icon: Convert.toString(item.icon ? item.icon : '<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg xmlns="http://www.w3.org/2000/svg" version="1.1"     width="120" height="120">  <rect x="14" y="23" width="200" height="50" fill="lime"      stroke="black" /></svg>'),
    updatedBy: '',
    createdBy: '',
    createdAt: '',
    updatedAt: '',
    deletedAt: '',
  }

}

export const ProductAttributesProcessedModel = function (item?:AttributeObject):AttributeObject {

  let val:AttributeObject = <AttributeObject>{};

  val = typeof item !== 'undefined'  ? item : val;

  return val;

}

export interface CategoryAttributeSetItem extends Data {
  group: string;
  // attributesOverride: CategoryAttributeSetInterface[];
  attributesOverride: AttributeOverrideInterface[];
}
export interface CategoryAttributeSetInterface {
  _id: string;
  mandatory: boolean;
}

export interface CategoryManagerInterface extends ItemManager<CategoryItem> {}

export const Category: CategoryManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: 'GET',
        url: `/pim/category/list?page=${page}&perPage=${perPage}`,
      });
    },
    get: id => {
      return instance.request({
        method: 'GET',
        url: `/pim/category/get?field=_id&value=${getId(id)}`,
      });
    },
    create: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/category/add`,
        data: Category.mapper(item),
      });
    },
    update: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/category/${getId(item._id)}/edit`,
        data: Category.mapper(item),
      });
    },
    delete: id => {
      return instance.request({
        method: 'POST',
        url: `/pim/category/${getId(id)}/delete`,
      });
    },
  },
  mapper: CategoryModel,
  entity: {
    getItem: response => {
      return getItem<CategoryItem>(response, Category.mapper);
    },
    getList: response => {
      return getList<CategoryItem>(response, Category.mapper);
    },
  },
};

// import {
//   Convert, Data,
//   DataItem,
//   DataList,
//   getItem,
//   getList,
//   MultiLingualArray,
//   MultiLingualText,
//   ResponseData
// } from "./datalist";
// import instance from "./index";
// import {Brand} from "./brand";
//
// export interface Category extends Data{
//
//   id:string|number,
//   name:string,
//   key:string,
//   nameTranslations:MultiLingualText,
//   hoverTexts:MultiLingualText,
//   parentId:string,
//   status:CategoryStatus,
//   categorySet:string,
//   icon:string,
//   updatedBy?:string,
//   createdBy?:string,
//   createdAt?:string,
//   updatedAt?:string,
//   deletedAt?:string
// }
//
// export const category = function (item:Category|any):Category {
//
//   return {
//     id: Convert.toString(item._id),
//     _id: Convert.toString(item._id),
//     name: Convert.toString(item.name),
//     key: Convert.toString(item.key),
//     nameTranslations: Convert.toMLText(item.nameTranslations),
//     hoverTexts: Convert.toMLText(item.hoverTexts),
//     status: Convert.toEnum<CategoryStatus>(CategoryStatus, item.status),
//     parentId: Convert.toString(item.parentId),
//     categorySet: Convert.toString(item.categorySet),
//     icon: Convert.toString(item.icon),
//     updatedBy: '',
//     createdBy: '',
//     createdAt: '',
//     updatedAt: '',
//     deletedAt: '',
//   }
//
// }
//
//
//
// export enum CategoryStatus {
//   'inactive',
//   'active'
// }
//
//
// export const getCategoryListFromApi = function (page: number, perPage: number):Promise<ResponseData<DataList<Category>>> {
//   return instance.request({
//     method: 'GET',
//     url: `/pim/category/list?page=${page}&perPage=${perPage}`,
//   });
// }
//
//
// export const getCategoryList = function ( response?: ResponseData<DataList<Category>>):DataList<Category> {
//
//   return getList<Category>(response,category);
//
// }
//
// export const getCategory = function ( response?: ResponseData<DataItem<Category>>):DataItem<Category> {
//
//   return getItem<Category>(response,category);
//
// }
//
//
//
//
// export const getCategoryFromApi = function (id:string):Promise<ResponseData<DataItem<Category>>> {
//   return instance.request({
//     method: 'GET',
//     url: `/pim/category/get?field=_id&value=${id}`
//   });
// }
//
//
// export const createCategoryApi = function (item:Category):Promise<ResponseData<DataItem<Category>>> {
//   return instance.request({
//     method: 'POST',
//     url: `/pim/category/add`,
//     data:category(item)
//   });
// }
// export const updateCategoryRequest= function (item:Category):Promise<ResponseData<DataItem<Category>>> {
//   return instance.request({
//     method: 'POST',
//     url: `/pim/category/${item._id}/edit`,
//     data:category(item)
//   });
// }
//

const isDefined = function(param: any | undefined) {
  if (typeof param !== 'undefined') {
    return param;
  }
  return false;
};

/** @type {number} */

/**
 * @returns
 */

function isString(param: undefined): null;
function isString(param: string): true;
function isString(param: any): null;

function isString(param: any | undefined): boolean | null {
  if (typeof param !== 'undefined') {
    return typeof param === 'string';
  }

  return false;
}

function isMatch<T>(param: match<T>): true;

function isMatch<T>(param: string): false;

function isMatch<T>(param: match | string): boolean {
  if (typeof param !== 'undefined') {
    return typeof param === 'string';
  }

  return false;
}

const getGeneralId = function<T extends { id: string }>(param?: string | match<T>): string | null {
  if (typeof param !== 'undefined') {
    if (typeof param !== 'string') {
      /**
       * @typedef param:match
       */
      if (typeof param.params !== 'undefined' && typeof param.params.id !== 'undefined') {
        return param.params.id;
      }
    } else {
      return param;
    }
  }

  return null;
};

export const getIdFromUrl = function(param?: string | match<{ id: string }>){

  if(typeof param === 'object'){

    if(typeof param.params === 'object'){

      if(param.params.id){
        return param.params.id;
      }
    }
  }
  if(typeof param === 'string' && param){
    return  param;
  }

  return null;
}

export const useCategory = function<T extends Data>(param?: string | match<{ id: string }>) {


  const [id, setId] = useState(getIdFromUrl(param));

  const [created, setCreated] = useState(id !== null);

  const [loaded, setLoaded] = useState(id === null);

  const [item, setItem] = useState(Category.entity.getItem() as any);

  const [errors, setErrors] = useState();

  const Manager = new Item<CategoryItem>(Category, setErrors, setLoaded, loaded, setItem, created, setCreated);

  useEffect(() => {
    if (!loaded) {
      if(id){
        Manager.Get(id);
      }else{
        setItem(Category.entity.getItem() as any)
      }
      setCreated(id !== null);
      setLoaded(true);
    }
  }, [id]);

  useEffect(() => {

    if(getIdFromUrl(param) && !created){

      setLoaded(false);
      setId(getIdFromUrl(param));

    }

    if(!getIdFromUrl(param) && created){

      setLoaded(false);
      setId(getIdFromUrl(param));

    }

  }, [param]);
  // useEffect(() => {
  //
  //   console.log(getIdFromUrl(param));
  //   console.log(id);
  //   if(getIdFromUrl(param) != id || !loaded){
  //
  //     if(id){
  //       Manager.Get(id);
  //     }else{
  //       setItem(Category.entity.getItem() as any)
  //     }
  //     setLoaded(true);
  //   }
  //   //
  //   // setId(getIdFromUrl(param) || '')
  //   // if(id && !created){
  //   //
  //   //   setLoaded(false);
  //   //
  //   // }
  //   //
  //   // if(!id && created){
  //   //
  //   //   setLoaded(false);
  //   //
  //   // }
  //
  // }, [param]);

  const save = function<T>(e: any) {
    setLoaded(true);
  };

  const onSave = (item: T) => {
    if(!created){

      Manager.Create(item as any);
    }else{
      Manager.Update(item as any);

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
    created,
  };

  return { item, setItem, setLoaded, loaded, onChange, errors, setErrors, created, setCreated, save, data };
};

export const useProduct = function<T extends Data>(param?: string | match<{ id: string }>) {
  const [id, setId] = useState(getGeneralId(param) || '');

  const [created, setCreated] = useState(id !== null);

  const [loaded, setLoaded] = useState(id === null);

  const [item, setItem] = useState(Product.entity.getItem() as any);

  const [errors, setErrors] = useState();

  const Manager = new Item<ProductItem>(Product, setErrors, setLoaded, loaded, setItem, created, setCreated);

  useEffect(() => {
    if (!loaded) {
      if(id){
        Manager.Get(id);
      }
      setLoaded(true);
    }
  }, [param]);

  useEffect(() => {

    if(param && !created){

      setLoaded(false);

    }

    if(!param && created){

      setLoaded(false);

    }

  }, [param]);

  const save = function<T>(e: any) {
    setLoaded(true);
  };

  const onSave = (item: T) => {
    if(!created){

      Manager.Create(item as any);
    }else{
      Manager.Update(item as any);

    }
  };
  const onCancel = (item: T) => {};
  const onError = (item: T) => {};
  const onChange = (it: T) => {
    // console.log(it);
    setItem(changePartial(item, it, Product.mapper ));
  };

  const data: MainComponentInterface<T> = {
    item: item.data,
    onChange,
    onSave,
    onCancel,
    onError,
    errors,
    loaded,
    created,
  };

  return { item, setItem, setLoaded, loaded, onChange, errors, setErrors, created, setCreated, save, data };
};
export const useAttribute = function<T extends Data>(param?: string | match<{ id: string }>) {
  const [id, setId] = useState(getGeneralId(param) || '');

  const [created, setCreated] = useState(id !== null);

  const [loaded, setLoaded] = useState(id === null);

  const [item, setItem] = useState(Attribute.entity.getItem() as any);

  const [errors, setErrors] = useState();

  const Manager = new Item<AttributeItem>(Attribute, setErrors, setLoaded, loaded, setItem, created, setCreated);

  useEffect(() => {
    if (!loaded) {
      if(id){
        Manager.Get(id);
      }
      setLoaded(true);
    }
  }, [param]);

  useEffect(() => {

    if(param && !created){

      setLoaded(false);

    }

    if(!param && created){

      setLoaded(false);

    }

  }, [param]);

  const save = function<T>(e: any) {
    setLoaded(true);
  };

  const onSave = (item: T) => {
    if(!created){

      Manager.Create(item as any);
    }else{
      Manager.Update(item as any);

    }
  };
  const onCancel = (item: T) => {};
  const onError = (item: T) => {};
  const onChange = (it: T) => {
    // console.log(it);
    setItem(changePartial(item, it, Attribute.mapper ));
  };

  const data: MainComponentInterface<T> = {
    item: item.data,
    onChange,
    onSave,
    onCancel,
    onError,
    errors,
    loaded,
    created,
  };

  return { item, setItem, setLoaded, loaded, onChange, errors, setErrors, created, setCreated, save, data };
};

export const setCachedObject = function <T>(id:IdObject, prefix:string, object:T) {
  localStorage.setItem(prefix+'_'+getId(id), JSON.stringify( object))
}
export const getCachedObject = function <T>(id:IdObject, prefix:string, defaultValue:T):T {
  let str =  localStorage.getItem(prefix+'_'+getId(id));
  return str ? JSON.parse( str ) : defaultValue;
}

export const useRelation = function<T extends Data>(entity: ItemManager<T>, param?: string | match<{ id: string }>) {
  const [id, setId] = useState(getGeneralId(param) || '');

  const [created, setCreated] = useState(id !== null);

  const [loaded, setLoaded] = useState(id === null);

  const [item, setItem] = useState(entity.entity.getItem() as any);

  const [errors, setErrors] = useState();

  const setCache = function<T extends Data>(item: DataItem<T>){
    localStorage.setItem(item.data.id as string, JSON.stringify( item) );
    setItem(item);
  }

  const Manager = new Item<T>(entity, setErrors, setLoaded, loaded, setCache as any , created, setCreated);


  const getCache = function(id:string){
    let str =  localStorage.getItem(id);
    return str ? JSON.parse( str ) : false;
  }

  useEffect(() => {
    if (!loaded) {
      if(id){

        let cached = getCache(id);

        if(cached){

          setItem(cached);

        }else{

          Manager.Get(id);

        }
      }
      setLoaded(true);
    }
  }, [param, id]);

  useEffect(() => {

    if(param && !created){

      setLoaded(false);

    }

    if(!param && created){

      setLoaded(false);

    }

  }, [param]);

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
    setItem(changePartial(item, it, entity.mapper ));
  };

  const data: MainComponentInterface<T> = {
    item: item.data,
    onChange,
    onSave,
    onCancel,
    onError,
    errors,
    loaded,
    created,
  };

  return { item, setItem, setLoaded, loaded, setId, onChange, errors, setErrors, created, setCreated, save, data };
};

export const useAttributeSet = function<T extends { id: string }>(param?: string | match<T>) {
  const [id, setId] = useState(getGeneralId(param) || '');

  const [created, setCreated] = useState(id !== null);

  const [loaded, setLoaded] = useState(id === null);

  const [item, setItem] = useState(AttributeSet.entity.getItem());

  const [errors, setErrors] = useState();

  const Manager = new Item<AttributeSetItem>(AttributeSet, setErrors, setLoaded, loaded, setItem, created, setCreated);

  const cachedCategory = useMemo(() => {}, [id]);

  useEffect(() => {
    if (!loaded) {
      Manager.Get(getId(id));
    }
  }, [param]);

  const onChange = function<T>(state: T, val: ModelAttributeType<T>) {
    setItem(changePartial<AttributeSetItem>(item, val, Category.mapper));
  };

  return { item, setItem, setLoaded, loaded, onChange, errors, setErrors, created, setCreated };
};






export const useItemList = function<T extends Data, P extends {
  title: string;
  link: { (id: string, data: any): string };
  nameField?: string;
  iconField?: string;
  columns: Column<any>[];
  selectable?:boolean;
}>(props: P, entity: ItemManager<T> ) {



  const [page, setPage] = useState(1);

  const [perPage, setPerPage] = useState(5);

  const [loaded, setLoaded] = useState(false);

  const [items, setItems] = useState(entity.entity.getList());

  const [errors, setErrors] = useState();

  const Manager = new Item<T>(entity, setErrors, setLoaded, loaded);

  const getList = function(){
    if (!loaded) {
      Manager.List({
        page:page,
        perPage:perPage
      }, setItems);
    }
  }

  useEffect(() => {
    getList();
  }, [props]);

  useEffect(() => {
    setLoaded(false);
    getList();
    console.log(page,perPage)
  }, [page, perPage]);

  const reload = function () {
    if(loaded){
      setLoaded(false);
      getList();
    }
  }


  const data: GeneralListComponent<T> = {
    link:props.link,
    selectable: Convert.toBool(props.selectable),
    title:props.title,
    columns:props.columns,
    
    items:items.data.list,
  // perPage={items.meta.perPage}
    errors:errors,
    loaded:loaded,
    btnDelete:false,
    nameField:props.nameField,
    
    onPageChange:setPage,
    onPerPageChange:setPerPage,
    meta: items.meta
  };

  return { items, setItems, setLoaded, loaded, errors, setErrors, data, reload};
};




export const useItem = function<T extends Data>(entity:ItemManager<T>, param?: string | match<{ id: string }>) {

  const [id, setId] = useState(getIdFromUrl(param));

  const [created, setCreated] = useState(id !== null);

  const [loaded, setLoaded] = useState(id === null);

  const [item, setItem] = useState(entity.entity.getItem() as any);

  const [errors, setErrors] = useState();

  const setCache = function<T extends Data>(item: DataItem<T>){
    localStorage.setItem(item.data.id as string, JSON.stringify( item) );
    setItem(item);
  }

  // const Manager = new Item<T>(entity, setErrors, setLoaded, loaded, setItem, created, setCreated);
  const Manager = new Item<T>(entity, setErrors, setLoaded, loaded, setItem, created, setCreated);


  const getCache = function(id:string){
    let str =  localStorage.getItem(id);
    return str ? JSON.parse( str ) : false;
  }

  useEffect(() => {
    if (!loaded) {
      if(id){

        let cached = getCache(id);

        if(cached){

          setItem(cached);

        }else{

          Manager.Get(id);

        }
      }
      setLoaded(true);
    }
  }, [param, id]);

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

    if(getIdFromUrl(param) && !created){

      setLoaded(false);
      setId(getIdFromUrl(param));

    }

    if(!getIdFromUrl(param) && created){

      setLoaded(false);
      setId(getIdFromUrl(param));

    }

  }, [param]);

  const save = function<T>(e: any) {
    setLoaded(true);
  };

  const onSave = (item: T) => {
    if(!created){

      Manager.Create(item as T);
    }else{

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
    created,
  };

  return { item, setItem, setLoaded, setId, loaded, onChange, errors, setErrors, created, setCreated, save, Manager, data };
};
