import {
  changePartial,
  Convert,
  getItem,
  getList,
  ItemStatus,
  MainComponentInterface,
  MultiLingualText
} from "./datalist";
import instance from "./index";
import {
  Data,
  DataItem,
  FuncSetItem,
  getId,
  IdObject,
  Item,
  ItemManager,
  ItemRequest,
  MapIdToItemType,
  MapItemToItemType
} from "./Lib/Item";
import {
  Attribute,
  AttributeInterface,
  AttributeModel,
  AttributeObjectInterface,
  AttributeOverrideInterface,
  AttributeOverrideModel,
  ImageFileInterface,
  ImageFileModel,
  ListCriteriaInterface,
  MetaInterface
} from "./attribute";
import React, { PropsWithChildren, useEffect, useMemo, useState } from "react";
import CategoryItemComponent from "../components/Pim/CategoryItemComponent";
import { match } from "react-router";
import { Product, ProductItem, ProductRequestInterface } from "./product";
import { GeneralListComponentInterface } from "../components/Pim/GeneralListComponent";
import { Column } from "react-table";
import { type } from "os";
import { useItem as legacyUseItem } from "./Lib/Hooks/useItem";
import { useItemList as legacyUseItemList } from "./Lib/Hooks/useItemList";
import { useRelation as legacyUseRelation } from "./Lib/Hooks/useRelation";
import {FilterQuery, SortQuery} from "./Lib/Page";
import {BrandItem} from "./brand";

export interface SeoMetaInterface {
  title: string;
  description: string;
  keyword: string;
}
export function SeoMetaModel(item: SeoMetaInterface): SeoMetaInterface;
export function SeoMetaModel(item: string): SeoMetaInterface;
export function SeoMetaModel(
  item?: SeoMetaInterface | string
): SeoMetaInterface {
  let model: SeoMetaInterface = {} as SeoMetaInterface;

  if (typeof item !== "undefined") {
    if (typeof item == "string") {
      model.title = item;
      model.description = item;
      model.keyword = item;
    } else {
      model.title = Convert.toString(item.title);
      model.description = Convert.toString(item.description);
      model.keyword = Convert.toString(item.keyword);
    }
  }

  return model;
}

export interface CategoryItem extends Data {
  key: string;
  nameTranslations: MultiLingualText;
  // hoverTexts: MultiLingualText;

  // seoTexts: MultiLingualText;
  commission: string | number;

  parentId: string;
  status: ItemStatus;
  // sort: MultiLingualText;
  path: string;
  image: ImageFileInterface;

  attributes: CategoryAttributeInterface[];
  meta: SeoMetaInterface;

  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  inheritedProperties: CategoryItemKey[];

  // attributesProcessed: AttributeObjectInterface;
  deletedAt?: string;
}
export type CategoryItemKey = keyof CategoryItem;

export const CategoryModel = function(item?: CategoryItem): CategoryItem {
  let model: CategoryItem = <CategoryItem>{};

  item = typeof item !== "undefined" ? item : model;

  model.id = Convert.toStringID(item._id);
  model._id = Convert.toStringID(item._id);
  model.name = Convert.toString(item.key);
  model.key = Convert.toString(item.key);
  model.path = Convert.toString(item.path);
  model.nameTranslations = Convert.toMLText(item.nameTranslations);
  model.meta = SeoMetaModel(item.meta);
  model.parentId = Convert.toString(item.parentId);
  model.status = Convert.toEnum<ItemStatus>(ItemStatus, item.status);
  model.attributes = Convert.toArrayObject(
    CategoryAttributeModel,
    item.attributes
  );
  model.commission = Convert.toString(item.commission);
  model.image = ImageFileModel(item.image);
  model.inheritedProperties = Convert.toArray(item.inheritedProperties);
  model.updatedBy = "";
  model.createdBy = "";
  model.createdAt = "";
  model.updatedAt = "";
  if (typeof item.deletedAt !== "undefined" && item.deletedAt) {
    model.deletedAt = item.deletedAt;
  }

  return model;
};
export const CategoryApiModel = function(item?: CategoryItem): CategoryItem {
  let model: CategoryItem = <CategoryItem>{};

  item = typeof item !== "undefined" ? item : model;

  model.id = Convert.toStringID(item._id);
  model._id = Convert.toStringID(item._id);
  model.name = Convert.toString(item.key);
  model.key = Convert.toString(item.key);
  model.path = Convert.toString(item.path);
  model.nameTranslations = Convert.toMLText(item.nameTranslations);
  model.meta = SeoMetaModel(item.meta);
  model.parentId = Convert.toString(item.parentId);
  model.inheritedProperties = Convert.toArray(item.inheritedProperties);
  model.status = Convert.toEnum<ItemStatus>(ItemStatus, item.status);

  if (model.inheritedProperties.indexOf("commission") > -1) {
    model.commission = -1;
  } else {
    model.commission = Convert.toString(item.commission);
  }

  if (model.inheritedProperties.indexOf("attributes") > -1) {
    model.attributes = Convert.toArrayObject(
      CategoryAttributeModel,
      item.attributes
    );
  } else {
    model.attributes = [];
  }

  model.image = ImageFileModel(item.image);
  model.inheritedProperties = [];

  return model;
};

export interface CategoryAttributeInterface extends AttributeInterface {
  mandatory: boolean;
  variationAllowed: boolean;
  displayable: boolean;
  filterable: boolean;
}
export function CategoryAttributeModel(
  item: CategoryAttributeInterface
): CategoryAttributeInterface;
export function CategoryAttributeModel(
  item: AttributeInterface
): CategoryAttributeInterface;
export function CategoryAttributeModel(item: null): CategoryAttributeInterface;
export function CategoryAttributeModel(): CategoryAttributeInterface;
export function CategoryAttributeModel(
  item?: AttributeInterface | null
): CategoryAttributeInterface {
  let model: CategoryAttributeInterface = {} as CategoryAttributeInterface;

  let variationAllowed: boolean = false;
  let displayable: boolean = false;
  let filterable: boolean = false;

  if (typeof item != "undefined" && item != null) {
    let tmp = item as CategoryAttributeInterface;

    if (typeof tmp.variationAllowed != "undefined") {
      variationAllowed = Convert.toBool(tmp.variationAllowed);
      displayable = Convert.toBool(tmp.displayable);
      filterable = Convert.toBool(tmp.filterable);
    }

    model = {
      variationAllowed,
      displayable,
      filterable,
      ...AttributeModel(item)
    };
  }

  return model;
}

export interface CategoryAttributePayloadInterface {
  _id: IdObject;
  mandatory: boolean;
  variationAllowed: boolean;
  displayable: boolean;
  filterable: boolean;
}
export interface CategoryEventAddAttribute {
  onAddAttribute: { (item: CategoryAttributePayloadInterface): void };
  onEditAttribute: { (item: CategoryAttributePayloadInterface[]): void };
  onDeleteAttribute: { (item: string): void };
}
export function CategoryAttributePayloadModel(
  item: CategoryAttributePayloadInterface
): CategoryAttributePayloadInterface;
export function CategoryAttributePayloadModel(
  item: CategoryAttributeInterface
): CategoryAttributePayloadInterface;
export function CategoryAttributePayloadModel(
  item: AttributeInterface
): CategoryAttributePayloadInterface;
export function CategoryAttributePayloadModel(
  item: null
): CategoryAttributePayloadInterface;
export function CategoryAttributePayloadModel(): CategoryAttributePayloadInterface;
export function CategoryAttributePayloadModel(
  item?:
    | AttributeInterface
    | CategoryAttributePayloadInterface
    | CategoryAttributeInterface
    | null
): CategoryAttributePayloadInterface {
  let model: CategoryAttributePayloadInterface = {} as CategoryAttributePayloadInterface;

  model._id = Convert.toStringID();
  model.mandatory = Convert.toBool();
  model.variationAllowed = Convert.toBool();
  model.displayable = Convert.toBool();
  model.filterable = Convert.toBool();
  let tmp;

  if (typeof item != "undefined" && item != null) {
    tmp = item as AttributeInterface;
    if (typeof tmp._id != "undefined") {
      model._id = Convert.toStringID(tmp._id);
      model.mandatory = Convert.toBool(tmp.mandatory);
    }

    tmp = item as CategoryAttributeInterface;
    if (typeof tmp.variationAllowed != "undefined") {
      model.variationAllowed = Convert.toBool(tmp.variationAllowed);
      model.displayable = Convert.toBool(tmp.displayable);
      model.filterable = Convert.toBool(tmp.filterable);
    }
  }

  return model;
}

export const ProductAttributesProcessedModel = function(
  item?: AttributeObjectInterface
): AttributeObjectInterface {
  let val: AttributeObjectInterface = <AttributeObjectInterface>{};

  val = typeof item !== "undefined" ? item : val;

  return val;
};

// /category/{id}/attribute/add
export interface CategoryRequestInterface extends ItemRequest<CategoryItem> {
  addAttribute: MapIdToItemType<AttributeInterface>;
  deleteAttribute: MapIdToItemType<AttributeInterface>;
}
export interface CategoryManagerInterface extends ItemManager<CategoryItem> {
  request: CategoryRequestInterface;
}

export const Category: CategoryManagerInterface = {
  request: {
    list: ({ page, perPage, filters, sort }) => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_PIM +
          `/category/list?page=${page}&perPage=${perPage}`+FilterQuery<CategoryItem>(filters)+SortQuery(sort),
      });
    },
    get: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_PIM +
          `/category/get?field=key&value=${getId(id)}`
      });
    },
    getById: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_PIM +
          `/category/get?field=_id&value=${getId(id)}`
      });
    },
    create: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/category/add`,
        data: CategoryApiModel(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url:
          process.env.REACT_APP_API_PIM + `/category/${getId(item._id)}/edit`,
        data: CategoryApiModel(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/category/${getId(id)}/delete`
      });
    },
    addAttribute: (child, parent) => {
      return instance.request({
        method: "POST",
        url:
          process.env.REACT_APP_API_PIM + `/category/${parent}/attribute/add`,
        data: {
          attributes: Array.isArray(child) ? child : [child]
        }
      });
    },
    deleteAttribute: (child, parent) => {
      return instance.request({
        method: "POST",
        url:
          process.env.REACT_APP_API_PIM +
          `/category/${parent}/attribute/delete`,
        data: {
          attributes: Array.isArray(child) ? child : [{ _id: child }]
        }
      });
    }
  },
  mapper: CategoryModel,
  entity: {
    getItem: response => {
      return getItem<CategoryItem>(response, Category.mapper);
    },
    getList: response => {
      return getList<CategoryItem>(response, Category.mapper);
    },
    getLink: item => {
      return `/pim/category/${getId(item.key)}/edit`;
    }
  }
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
//     url: process.env.REACT_APP_API_PIM+`/category/list?page=${page}&perPage=${perPage}`,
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
//     url: process.env.REACT_APP_API_PIM+`/category/get?field=_id&value=${id}`
//   });
// }
//
//
// export const createCategoryApi = function (item:Category):Promise<ResponseData<DataItem<Category>>> {
//   return instance.request({
//     method: 'POST',
//     url: process.env.REACT_APP_API_PIM+`/category/add`,
//     data:category(item)
//   });
// }
// export const updateCategoryRequest= function (item:Category):Promise<ResponseData<DataItem<Category>>> {
//   return instance.request({
//     method: 'POST',
//     url: process.env.REACT_APP_API_PIM+`/category/${item._id}/edit`,
//     data:category(item)
//   });
// }
//

const isDefined = function(param: any | undefined) {
  if (typeof param !== "undefined") {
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
  if (typeof param !== "undefined") {
    return typeof param === "string";
  }

  return false;
}

function isMatch<T>(param: match<T>): true;

function isMatch<T>(param: string): false;

function isMatch<T>(param: match | string): boolean {
  if (typeof param !== "undefined") {
    return typeof param === "string";
  }

  return false;
}

export const getIdFromUrl = function(param?: string | match<{ id: string }>) {
  if (typeof param === "object") {
    if (typeof param.params === "object") {
      if (param.params.id) {
        return param.params.id;
      }
    }
  }
  if (typeof param === "string" && param) {
    return param;
  }

  return null;
};

export const setCachedObject = function<T>(
  id: IdObject,
  prefix: string,
  object: T
) {
  localStorage.setItem(prefix + "_" + getId(id), JSON.stringify(object));
};
export const getCachedObject = function<T>(
  id: IdObject,
  prefix: string,
  defaultValue: T
): T {
  let str = localStorage.getItem(prefix + "_" + getId(id));
  return str ? JSON.parse(str) : defaultValue;
};

export const useRelation = legacyUseRelation;
export const useItemList = legacyUseItemList;
export const useItem = legacyUseItem;
