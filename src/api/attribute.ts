import {
  ClassType,
  Convert,
  GeneralItem, getDefaultLanguage,
  getItem,
  getList,
  ItemStatus,
  MultiLingualArray,
  MultiLingualNumber,
  MultiLingualText,
} from './datalist';
import instance from './index';
import { Data, getId, IdObject, IdOid, ItemManager } from './Lib/Item';
import React, { useState } from 'react';
import {price, Price, ProductVariationInterface} from "./product";

export interface AttributeItem extends Data {
  key: string;
  nameTranslations: MultiLingualText;
  seoTexts: MultiLingualText;
  hoverTexts: MultiLingualText;
  attrType: AttributeType;
  defaultValue: MultiLingualText;
  mandatory: boolean;
  options: MultiLingualArray;
  variationAllowed: boolean;
  printerFormat: MultiLingualText;
  status: ItemStatus;
  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
  group: string;
  value: MultiLingualText;
}

export interface AttributeSetAttributeInterface extends Data {
  value: MultiLingualText;
  group?: string;
  sort: MultiLingualNumber;
  headingName: MultiLingualText;
  variationAllowed: boolean;
}
export interface ProductAttributeInterface extends Data {
  value: MultiLingualText;
  group: string;
}

export const AttributeSetAttributeModel = function(
  item: AttributeSetAttributeInterface,
): AttributeSetAttributeInterface {
  return {
    id: Convert.toStringID(item._id),
    _id: Convert.toStringID(item._id),
    name: Convert.toString(item.name),
    group: Convert.toString(item.group),
    value: Convert.toMLText(item.value),
    sort: Convert.toMLNumber(item.sort),
    headingName: Convert.toMLText(item.headingName),
    variationAllowed: Convert.toBool(item.variationAllowed),
  };
};
export const ProductAttributeModel = function(item: ProductAttributeInterface): ProductAttributeInterface {
  return {
    group: Convert.toString('all'),
    id: Convert.toStringID(item._id),
    _id: Convert.toStringID(item._id),
    name: Convert.toString(item.name),
    value: Convert.toMLText(item.value),
  };
};

export interface ProductVariationMediaInterface {
  media: File;
  variationId?: string;
  isDefault: boolean;
}
export const ProductVariationMediaModel = function(item: ProductVariationMediaInterface): ProductVariationMediaInterface {
  return {
    media: item.media,
    variationId: Convert.toString(item.variationId),
    isDefault: Convert.toBool(item.isDefault),
  };
};

export interface AttributeOverrideInterface {
  _id: IdObject;
  mandatory: boolean;
  variationAllowed: boolean;
}
export const AttributeOverrideModel = function (item:AttributeOverrideInterface):AttributeOverrideInterface {
  return {
    _id: Convert.toStringID(item._id),
    mandatory: Convert.toBool(item.mandatory),
    // variationAllowed: Convert.toBool(item.variationAllowed),
    variationAllowed: true,
  }
}


export interface ProductVariationAttributeInterface {
  attributeId: string;
  // value: MultiLingualText
  value: string
  attributeName: string;
}
export function ProductVariationAttribute (item?:AttributeItem):ProductVariationAttributeInterface ;
export function ProductVariationAttribute (item?:ProductVariationAttributeInterface):ProductVariationAttributeInterface ;
export function ProductVariationAttribute (item?:ProductVariationAttributeInterface|AttributeItem):ProductVariationAttributeInterface {
  let model:ProductVariationAttributeInterface = {} as ProductVariationAttributeInterface;

  // item = typeof item !== 'undefined' ? item : model;

  console.log(item)
  let tmp = item as any;

  if(typeof tmp.attributeId !== 'undefined'){
    item = item as ProductVariationAttributeInterface;
    model.attributeId= Convert.toString(item.attributeId);
    model.value= Convert.toMLText(item.value)[getDefaultLanguage()];
    model.attributeName= Convert.toString(item.attributeName);
  }

  if(typeof tmp._id !== 'undefined'){
    item = item as AttributeItem;
    model.attributeId= Convert.toStringID(item._id);
    model.value= Convert.toMLText(item.value)[getDefaultLanguage()];
    model.attributeName= Convert.toString(item.name);
  }



  return model;
}


export interface MetaInterface {
  page: number;
  perPage: number;
  total: number;
  exists: number;
}
export const MetaModel = function (item?:MetaInterface):MetaInterface {
  // console.log(item);
  item =  typeof item !== 'undefined' ? item : {} as MetaInterface;
  return {
    page: Convert.toNumber(item.page),
    perPage: Convert.toNumber(item.perPage),
    total: Convert.toNumber(item.total),
    exists: Convert.toNumber(item.exists),
  };
}

export interface LegacyProductVariationInterface {
  name: string,
  title: MultiLingualText;
  price: Price;
  options: MultiLingualArray;
  attributeId: string;
  inheritMediaFrom: number;
  value: string;
  mergeWith: ProductVariationAttributeInterface;
  attrType: AttributeType;
}
export interface ApiProductVariationInterface {
  name: string,
  title: MultiLingualText;
  price: Price;
  attributeId: string;
  inheritMediaFrom: number;
  value: string;
  mergeWith: ProductVariationAttributeInterface[];
}
export function LegacyProductVariationModel(item:LegacyProductVariationInterface):ApiProductVariationInterface;
export function LegacyProductVariationModel(item:ProductVariationInterface):ApiProductVariationInterface;
export function LegacyProductVariationModel(item:LegacyProductVariationInterface|ProductVariationInterface):ApiProductVariationInterface {

  console.log(item);
  let name: string = '';
  let title: MultiLingualText = {} as MultiLingualText;
  let value: string = '';
  // let price: Price = {} as Price;
  let inheritMediaFrom: number = 0;
  let attrType: AttributeType = AttributeType.textBox;
  let attributeId: string = '';
  let mergeWith: ProductVariationAttributeInterface[] = [];


  let model:ApiProductVariationInterface = {
    name,
    title,
    price : {} as Price,
    inheritMediaFrom,
    attributeId,
    value,
    mergeWith

  };


  let legacy = item as any;

  if(typeof legacy.attributeId !== 'undefined' && legacy.attributeId){
    item = item as LegacyProductVariationInterface;
    model.inheritMediaFrom = Convert.toNumber(item.inheritMediaFrom);
    model.price = price(item.price);
    model.title = Convert.toMLText(item.title);
    model.attributeId = Convert.toString(item.attributeId);
    model.value = Convert.toMLText(item.value)[getDefaultLanguage()];
    // item.attributeId;
  }
  if(typeof legacy.attributes !== 'undefined' && legacy.attributes){
    item = item as ProductVariationInterface;

    model.inheritMediaFrom = Convert.toNumber(item.inheritMediaFrom);
    model.price = price(item.price);
    model.title = Convert.toMLText(item.title);

    let attributes: AttributeItem[]  = Convert.toArrayObject(Attribute.mapper, item.mergeAttributes);

    let primaryAttribute = attributes.pop();


    if(typeof primaryAttribute !== 'undefined'){
      model.attributeId = Convert.toStringID(primaryAttribute.id);
      model.value = primaryAttribute.value[getDefaultLanguage()];
      model.name = primaryAttribute.name;
    }


    // model.inheritMediaFrom = Convert.toNumber(item.inheritMediaFrom);
    // model.price = price(item.price);
    // model.title = Convert.toMLText(item.title);
    model.mergeWith = Convert.toArrayObject<ProductVariationAttributeInterface,AttributeItem>(ProductVariationAttribute, attributes);
  }





  return model;
  // return {
  //   name: Convert.toString(item.name),
  //   title: Convert.toMLText(item.title),
  //   price: price(item.price),
  //   attributeId: Convert.toString(item.attributeId),
  //   inheritMediaFrom: Convert.toNumber(item.inheritMediaFrom),
  //   value: Convert.toString(item.value),
  //   mergeWith: ProductVariationAttribute(item.mergeWith),
  //   options: Convert.toMLArray(item.options),
  //   attrType: Convert.toEnum<AttributeType>(AttributeType,item.attrType),
  // };
}


const a = {
  "0": {
    "fileName": "107108366258627.jpeg",
    "filePath": "product/images/2019/11/20/17/10710836",
    "md5Checksum": "dda468e46e12712dda0c127e756d6d63",
    "size": 144516,
    "extension": "jpeg",
    "createdAt": "2019-11-20 17:52:55",
    "isDefault": false
  }
}

export enum MediaExtension {
  jpg= "jpg",
  jpeg="jpeg",
  csv="csv"
}

export interface ProductMediaInterface {
  name: string,
  fileName: string
  filePath: string
  md5Checksum: string
  size: number
  extension: MediaExtension
  createdAt: string
  isDefault: boolean
  src: string
}


export const ProductMediaModel = function(item:ProductMediaInterface):ProductMediaInterface{
  return {
    name:  Convert.toString(item.fileName),
    createdAt:  Convert.toString(item.createdAt),
    extension:  Convert.toEnum(MediaExtension, item.extension),
    fileName:  Convert.toString(item.fileName),
    filePath:  Convert.toString(item.filePath),
    isDefault:  Convert.toBool(item.isDefault),
    md5Checksum: Convert.toString(item.md5Checksum),
    size: Convert.toNumber(item.size),
    src: Convert.toString(item.fileName)
  }
}

export interface FileObjectInterface {
  fileName: string;
  filePath: string;
  isDefault: boolean;
  checksum: string;
  fileSize: string;
  fileExtension: string;
  createdAt: string;
}

const useProductItem = function(id: string) {
  const [item, setItem] = useState();

  const onChange = function() {};

  return { item, setItem, onChange };
};

//
// export class ProductAttributes extends GeneralItem<ProductAttributeInterface> implements ProductAttributeInterface {
//   _id: IdObject;
//   group: string;
//   id: IdObject;
//   name: string;
//   value: MultiLingualText;
//
//   constructor(props?: ProductAttributeInterface) {
//     super();
//     let item = {
//       group: undefined,
//       id: undefined,
//       _id: undefined,
//       name: undefined,
//       value: undefined,
//     };
//     if (typeof props !== 'undefined') {
//       item = props as any;
//     }
//     this.group = Convert.toString(item.group);
//     this.id = Convert.toStringID(item._id);
//     this._id = Convert.toStringID(item._id);
//     this.name = Convert.toString(item.name);
//     this.value = Convert.toMLText(item.value);
//   }
// }

export interface AttributeObject {
  [key: string]: AttributeItem;
}

export enum AttributeType {
  number = 'number',
  decimal = 'decimal',
  textField = 'textField',
  dropDown = 'dropDown',
  dropDownMulti = 'dropDownMulti',
  checkBox = 'checkBox',
  radioBox = 'radioBox',
  color = 'color',
  textBox = 'textBox',
}
export const AttributeTypeArray = [
  { key: 'number', value: 'number' },
  { key: 'decimal', value: 'decimal' },
  { key: 'textField', value: 'textField' },
  { key: 'dropDown', value: 'dropDown' },
  { key: 'dropDownMulti', value: 'dropDownMulti' },
  { key: 'checkBox', value: 'checkBox' },
  { key: 'radioBox', value: 'radioBox' },
  { key: 'color', value: 'color' },
  { key: 'textBox', value: 'textBox' },
];
export interface AttributeManagerInterface extends ItemManager<AttributeItem> {}

export const Attribute: AttributeManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: 'GET',
        url: `/pim/attribute/list?page=${page}&perPage=${perPage}`,
      });
    },
    get: id => {
      return instance.request({
        method: 'GET',
        url: `/pim/attribute/get?field=_id&value=${getId(id)}`,
      });
    },
    create: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/attribute/add`,
        data: Attribute.mapper(item),
      });
    },
    update: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/attribute/${getId(item._id)}/edit`,
        data: Attribute.mapper(item),
      });
    },
    delete: id => {
      return instance.request({
        method: 'POST',
        url: `/pim/attribute/${getId(id)}/delete`,
      });
    },
  },
  mapper: item => {
    return {
      id: Convert.toStringID(item._id),
      _id: Convert.toStringID(item._id),
      name: Convert.toString(item.name),
      key: Convert.toString(item.key),
      group: Convert.toString(item.group),
      value: Convert.toMLText(item.value),
      nameTranslations: Convert.toMLText(item.nameTranslations),
      seoTexts: Convert.toMLText(item.seoTexts),
      hoverTexts: Convert.toMLText(item.hoverTexts),
      attrType: Convert.toEnum<AttributeType>(AttributeType, item.attrType),
      defaultValue: Convert.toMLText(item.defaultValue),
      mandatory: Convert.toBool(item.mandatory),
      status: Convert.toEnum<ItemStatus>(ItemStatus, item.status),
      options: Convert.toMLArray(item.options),
      variationAllowed: true,//Convert.toBool(item.variationAllowed),
      printerFormat: Convert.toMLText(item.printerFormat),
      updatedBy: '',
      createdBy: '',
      createdAt: '',
      updatedAt: '',
      deletedAt: '',
    };
  },
  entity: {
    getItem: response => {
      return getItem<AttributeItem>(response, Attribute.mapper);
    },
    getList: response => {
      return getList<AttributeItem>(response, Attribute.mapper);
    },
  },
};

//
//
// export interface Attribute extends Data{
//
//   id:string|number,
//   name:string,
//   key:string,
//   nameTranslations:MultiLingualText,
//   seoTexts:MultiLingualText,
//   hoverTexts:MultiLingualText,
//   attrType:AttributeType,
//   defaultValue:MultiLingualText,
//   mandatory:boolean,
//   options:MultiLingualArray,
//   variationAllowed:boolean,
//   printerFormat:MultiLingualText,
//   status:AttributeStatus,
//   updatedBy?:string,
//   createdBy?:string,
//   createdAt?:string,
//   updatedAt?:string,
//   deletedAt?:string
//   group?:string
// }
// export const attribute = function (item:Attribute|any):Attribute {
//
//   return {
//     id: Convert.toStringID(item._id),
//     _id: Convert.toStringID(item._id),
//     name: Convert.toString(item.name),
//     key: Convert.toString(item.key),
//     group: Convert.toString(item.group),
//     nameTranslations: Convert.toMLText(item.nameTranslations),
//     seoTexts: Convert.toMLText(item.seoTexts),
//     hoverTexts: Convert.toMLText(item.hoverTexts),
//     attrType: Convert.toEnum<AttributeType>(AttributeType, item.attrType),
//     defaultValue: Convert.toMLText(item.defaultValue),
//     mandatory: Convert.toBool(item.mandatory),
//     status: Convert.toEnum<AttributeStatus>(AttributeStatus, item.status),
//     options: Convert.toMLArray(item.options),
//     variationAllowed: Convert.toBool(item.variationAllowed),
//     printerFormat: Convert.toMLText(item.printerFormat),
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
// export enum AttributeStatus {
//   'active',
//   'inactive'
// }
//
// export const getAttributeListFromApi = function (page: number, perPage: number):Promise<ResponseData<DataList<Attribute>>> {
//   return instance.request({
//     method: 'GET',
//     url: `/pim/attribute/list?page=${page}&perPage=${perPage}`,
//   });
// }
//
//
// export const getAttributeList = function ( response?: ResponseData<DataList<Attribute>>):DataList<Attribute> {
//
//   return getList<Attribute>(response,attribute);
//
// }
//
// export const getAttribute = function ( response?: ResponseData<DataItem<Attribute>>):DataItem<Attribute> {
//
//   return getItem<Attribute>(response,attribute);
//
// }
//
//
//
//
//
//
// export const getAttributeFromApi = function (id:string):Promise<ResponseData<DataItem<Attribute>>> {
//   return instance.request({
//     method: 'GET',
//     url: `/pim/attribute/get?field=_id&value=${id}`
//   });
// }
//
// export const createAttributeApi = function (item:Attribute):Promise<ResponseData<DataItem<Attribute>>> {
//   return instance.request({
//     method: 'POST',
//     url: `/pim/attribute/add`,
//     data:attribute(item)
//   });
// }
// export const updateAttributeRequest= function (item:Attribute):Promise<ResponseData<DataItem<Attribute>>> {
//   return instance.request({
//     method: 'POST',
//     url: `/pim/attribute/${item._id}/edit`,
//     data:attribute(item)
//   });
// }
//
// // export const UpdateAction:ApiRequestAction<Attribute> = function(item, request, setValue, setError, message){
// //
// // }
//
// interface ApiInterface<T> {
//   UpdateAction:(ApiAction<T>)
// }
// //
// // export const Api:ApiInterface<Attribute> = {
// //   UpdateAction : function (item, setValue, setError, message) {
// //
// //     ParseApiRequestAction(updateAttributeRequest(item), setValue, )
// //
// //
// //   }
// // }
// // request:Promise<ResponseData<DataItem<T>>>,
//
// // const ParseApiRequestAction:ApiRequestAction<T> = function(request, setValue, setError, message){
// //
// // }
//
//     type ApiAction<T> = {(item:T, setValue:{(value:T):void}, setError:{(value:T):void}, message:string):void};
// // type ApiRequestAction<T> = {(request:Promise<ResponseData<DataItem<T>>>, setValue:{(value:T):void}, setError:{(value:T):void}, message:string):void};
//
// export function promptSuccess(message:string, redirect:string) {
//
//
// }
//
//
