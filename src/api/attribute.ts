import {
  ClassType,
  Convert,
  GeneralItem,
  getDefaultLanguage,
  getItem,
  getList,
  ItemStatus,
  MultiLingualArray,
  MultiLingualNumber,
  MultiLingualText
} from "./datalist";
import instance from "./index";
import { Data, getId, IdObject, IdOid, ItemManager } from "./Lib/Item";
import React, { useState } from "react";
import { price, Price } from "./product";
import { CategoryAttributeInterface, CategoryItem } from "./category";
import {FilterQuery, PageFilterInterface, PageSortInterface, SortQuery} from "./Lib/Page";

export enum ItemScope {
  global = "global",
  specific = "specific"
}

export enum AttributeType {
  number = "number",
  decimal = "decimal",
  textField = "textField",
  textBox = "textBox",
  list = "list",
  listMulti = "listMulti"
}
export const AttributeTypeArray = [
  { key: "number", value: "number" },
  { key: "decimal", value: "decimal" },
  { key: "textField", value: "textField" },
  { key: "textBox", value: "textBox" },
  { key: "list", value: "list" },
  { key: "listMulti", value: "Multi Select List" }
];

export interface AttributeInterface extends Data {
  key: string;
  nameTranslations: MultiLingualText;
  seoTexts: MultiLingualText;
  hoverTexts: MultiLingualText;
  printerFormat: MultiLingualText;
  attrType: AttributeType;
  defaultValue: MultiLingualArray;
  mandatory: boolean;
  options: MultiLingualArray;
  // variationAllowed: boolean;
  status: ItemStatus;
  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
  scope: ItemScope;
  value: MultiLingualArray;
}

// export interface ProductAttributeInterface extends Data {
//   value: MultiLingualText[];
// }
export interface ProductAttributeInterface extends AttributeInterface {
  mandatory: boolean;
  variationAllowed: boolean;
  displayable: boolean;
  filterable: boolean;
  defaultValueUsed: boolean;
}

export function AttributeModel(item: AttributeInterface): AttributeInterface;
export function AttributeModel(item: null): AttributeInterface;
export function AttributeModel(): AttributeInterface;
export function AttributeModel(
  item?: AttributeInterface | null
): AttributeInterface {
  let model: AttributeInterface = {} as AttributeInterface;

  if (typeof item != "undefined" && item != null) {
    model.id = Convert.toStringID(item._id);
    model._id = Convert.toStringID(item._id);
    model.name = Convert.toString(item.key);
    model.key = Convert.toString(item.key);
    model.value = Convert.toMLArray(item.value);
    model.nameTranslations = Convert.toMLText(item.nameTranslations);
    model.seoTexts = Convert.toMLText(item.seoTexts);
    model.hoverTexts = Convert.toMLText(item.hoverTexts);
    model.attrType = Convert.toEnum<AttributeType>(
      AttributeType,
      item.attrType
    );
    model.scope = Convert.toEnum<ItemScope>(ItemScope, item.scope);
    model.defaultValue = Convert.toMLArray(item.defaultValue);
    model.mandatory = Convert.toBool(item.mandatory);
    model.status = Convert.toEnum<ItemStatus>(ItemStatus, item.status);
    model.options = Convert.toMLArray(item.options);
    model.printerFormat = Convert.toMLText(item.printerFormat);
    model.updatedBy = "";
    model.createdBy = "";
    model.createdAt = "";
    model.updatedAt = "";
    if (typeof item.deletedAt !== "undefined" && item.deletedAt) {
      model.deletedAt = item.deletedAt;
    }
  }
  return model;
}

export interface AttributeUpdateItem
  extends Omit<AttributeInterface, "attrType"> {
  readonly attrType?: AttributeType;
}

export function ProductAttributeModel(
  item: AttributeInterface
): ProductAttributeInterface;
export function ProductAttributeModel(
  item: ProductAttributeInterface
): ProductAttributeInterface;
export function ProductAttributeModel(
  item: ProductAttributeInterface | AttributeInterface
): ProductAttributeInterface {
  let model: ProductAttributeInterface = {} as ProductAttributeInterface;

  let variationAllowed: boolean = false;
  let displayable: boolean = false;
  let filterable: boolean = false;
  let defaultValueUsed: boolean = false;

  if (typeof item != "undefined" && item != null) {
    let tmp = item as ProductAttributeInterface;

    if (typeof tmp.variationAllowed != "undefined") {
      variationAllowed = Convert.toBool(tmp.variationAllowed);
      displayable = Convert.toBool(tmp.displayable);
      filterable = Convert.toBool(tmp.filterable);
      defaultValueUsed = Convert.toBool(tmp.defaultValueUsed);
    }

    model = {
      variationAllowed,
      displayable,
      filterable,
      defaultValueUsed,
      ...AttributeModel(item)
    };
  }

  return model;
}

export interface ProductVariationMediaInterface {
  media: File;
  variationId?: string;
  isDefault: boolean;
}
export const ProductVariationMediaModel = function(
  item: ProductVariationMediaInterface
): ProductVariationMediaInterface {
  return {
    media: item.media,
    variationId: Convert.toString(item.variationId),
    isDefault: Convert.toBool(item.isDefault)
  };
};

export interface AttributeOverrideInterface {
  _id: IdObject;
  mandatory: boolean;
  variationAllowed: boolean;
}
export const AttributeOverrideModel = function(
  item: AttributeOverrideInterface
): AttributeOverrideInterface {
  return {
    _id: Convert.toStringID(item._id),
    mandatory: Convert.toBool(item.mandatory),
    // variationAllowed: Convert.toBool(item.variationAllowed),
    variationAllowed: true
  };
};

export interface ProductVariationAttributeInterface {
  attributeId: string;
  // value: MultiLingualText
  value: string;
  attributeName: string;
}
export function ProductVariationAttribute(
  item?: AttributeInterface
): ProductVariationAttributeInterface;
export function ProductVariationAttribute(
  item?: ProductVariationAttributeInterface
): ProductVariationAttributeInterface;
export function ProductVariationAttribute(
  item?: ProductVariationAttributeInterface | AttributeInterface
): ProductVariationAttributeInterface {
  let model: ProductVariationAttributeInterface = {} as ProductVariationAttributeInterface;

  // item = typeof item !== 'undefined' ? item : model;

  console.log(item);
  let tmp = item as any;

  if (typeof tmp.attributeId !== "undefined") {
    item = item as ProductVariationAttributeInterface;
    model.attributeId = Convert.toString(item.attributeId);
    model.value = Convert.toMLText(item.value)[getDefaultLanguage()];
    model.attributeName = Convert.toString(item.attributeName);
  }

  if (typeof tmp._id !== "undefined") {
    item = item as AttributeInterface;
    model.attributeId = Convert.toStringID(item._id);
    // model.value= Convert.toMLText(item.value)[getDefaultLanguage()];
    model.attributeName = Convert.toString(item.name);
  }

  return model;
}

export interface MetaInterface {
  page: number;
  perPage: number;
  total: number;
  exists: number;
}

export interface ListCriteriaInterface {
  page: number;
  perPage: number;
  filter: string[];
  sort: string[];
}
export const ListCriteriaModel = function(
  item?: ListCriteriaInterface
): ListCriteriaInterface {
  // console.log(item);
  item = typeof item !== "undefined" ? item : ({} as ListCriteriaInterface);
  return {
    page: Convert.toNumber(item.page),
    perPage: Convert.toNumber(item.perPage),
    filter: [],
    sort: []
  };
};

export const MetaModel = function(item?: MetaInterface): MetaInterface {
  // console.log(item);
  item = typeof item !== "undefined" ? item : ({} as MetaInterface);
  return {
    page: Convert.toNumber(item.page),
    perPage: Convert.toNumber(item.perPage),
    total: Convert.toNumber(item.total),
    exists: Convert.toNumber(item.exists)
  };
};

export interface AttributeValuesInterface {
  [key: string]: MultiLingualArray;
}
export interface AttributeObjectInterface {
  [key: string]: AttributeInterface;
}

//
export function AttributeObjectModel(
  item: AttributeInterface[]
): AttributeObjectInterface;
export function AttributeObjectModel(
  item: AttributeInterface[],
  values: AttributeInterface[]
): AttributeObjectInterface;
export function AttributeObjectModel(
  item: ProductAttributeInterface[],
  values: AttributeInterface[]
): AttributeObjectInterface;
export function AttributeObjectModel(
  item: AttributeObjectInterface
): AttributeObjectInterface;
export function AttributeObjectModel(
  item: AttributeObjectInterface | AttributeInterface[],
  values?: AttributeInterface[]
): AttributeObjectInterface {
  let model: AttributeObjectInterface = {};

  if (typeof values !== "undefined" && Array.isArray(values)) {
    model = AttributeObjectModel(values);
  }

  if (Array.isArray(item)) {
    item = item as AttributeInterface[];
    item.map((v, i) => {
      model[v.key] = v;
    });
  }

  return model;
}

export function AttributeValuesModel(
  item: AttributeInterface[]
): AttributeValuesInterface;
export function AttributeValuesModel(
  item: AttributeInterface[]
): AttributeValuesInterface;
export function AttributeValuesModel(
  item: AttributeObjectInterface
): AttributeValuesInterface;
export function AttributeValuesModel(
  item: AttributeObjectInterface,
  attribute: AttributeInterface
): AttributeValuesInterface;
export function AttributeValuesModel(
  item: AttributeObjectInterface,
  attribute: AttributeObjectInterface
): AttributeValuesInterface;
export function AttributeValuesModel(
  item: AttributeInterface[],
  attribute: AttributeValuesInterface
): AttributeValuesInterface;

export function AttributeValuesModel(
  item: AttributeInterface[] | AttributeObjectInterface | AttributeInterface[],
  attribute?:
    | AttributeValuesInterface
    | AttributeInterface
    | AttributeObjectInterface
): AttributeValuesInterface {
  let model: AttributeValuesInterface = {};

  if (Array.isArray(item)) {
    item = item as AttributeInterface[];
    attribute = attribute as undefined;
    item.map((v, i) => {
      model[v.key] = Convert.toMLArray(v.value);
    });
  }

  return model;
}

const a = {
  "0": {
    fileName: "107108366258627.jpeg",
    filePath: "product/images/2019/11/20/17/10710836",
    md5Checksum: "dda468e46e12712dda0c127e756d6d63",
    size: 144516,
    extension: "jpeg",
    createdAt: "2019-11-20 17:52:55",
    isDefault: false
  }
};

export enum MediaExtension {
  jpg = "jpg",
  jpeg = "jpeg",
  csv = "csv"
}

export interface ImageFileInterface {
  _id: string;
  name: string;
  fileName: string;
  filePath: string;
  md5Checksum: string;
  size: number;
  extension: MediaExtension;
  // createdAt: string
  isDefault: boolean;
  src: string;
  base64?: string;
}

export const ImageFileModel = function(
  item: ImageFileInterface
): ImageFileInterface {
  let val: ImageFileInterface = <ImageFileInterface>{};

  item = typeof item !== "undefined" ? item : val;
  return {
    _id: Convert.toString(item.fileName),
    name: Convert.toString(item.fileName),
    // createdAt:  Convert.toString(item.createdAt),
    extension: Convert.toEnum(MediaExtension, item.extension),
    fileName: Convert.toString(item.fileName),
    filePath: Convert.toString(item.filePath),
    isDefault: Convert.toBool(item.isDefault),
    md5Checksum: Convert.toString(item.md5Checksum),
    size: Convert.toNumber(item.size),
    src: Convert.toString(item.fileName)
  };
};

export interface FileObjectInterface {
  fileName: string;
  filePath: string;
  isDefault: boolean;
  checksum: string;
  fileSize: string;
  fileExtension: string;
  createdAt: string;
}

export interface AttributeManagerInterface
  extends ItemManager<AttributeInterface> {}

export const Attribute: AttributeManagerInterface = {
  request: {
    list: ({ page, perPage, filters, sort }) => {
      console.log(filters);
      console.log(sort);
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_PIM +
          `/attribute/list?page=${page}&perPage=${perPage}`+FilterQuery<AttributeInterface>(filters)+SortQuery(sort)
      });
    },
    get: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_PIM +
          `/attribute/get?field=key&value=${getId(id)}`
      });
    },
    getById: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_PIM +
          `/attribute/get?field=_id&value=${getId(id)}`
      });
    },
    create: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/attribute/add`,
        data: Attribute.mapper(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url:
          process.env.REACT_APP_API_PIM + `/attribute/${getId(item._id)}/edit`,
        data: Attribute.mapper(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/attribute/${getId(id)}/delete`
      });
    }
  },
  mapper: AttributeModel,
  entity: {
    getItem: response => {
      return getItem<AttributeInterface>(response, AttributeModel);
    },
    getList: response => {
      return getList<AttributeInterface>(response, AttributeModel);
    },
    getLink: item => {
      return `/pim/attribute/${getId(item.key)}/edit`;
    }
  }
};
