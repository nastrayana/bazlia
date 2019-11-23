import {
  Convert,
  getDefaultLanguage,
  getItem,
  getList,
  ItemStatus,
  MultiLingualArray,
  MultiLingualText
} from './datalist';
import instance from './index';
import {Data, getId, IdObject, ItemManager, ItemRequest, MapIdToItemType, MapItemToItemType} from './Lib/Item';
import { AttributeSet, AttributeSetItem, AttributeSetObject } from './attribute-set';
import {
  ProductAttributeInterface,
  ProductAttributeModel,
  LegacyProductVariationModel,
  LegacyProductVariationInterface,
  ProductMediaInterface,
  ProductMediaModel,
  AttributeType, AttributeObject, AttributeItem, Attribute
} from './attribute';
import {Category, CategoryItem, CategoryModel} from "./category";
import {BrandItem, BrandModel} from "./brand";

export interface Price {
  original: string;
  special: string;
  currency: string;
}
export function price(item: Price | undefined | null| string| number): Price {
  const price: Price = {
    original: '',
    special: '',
    currency: '',
  };
  if (typeof item !== 'undefined') {
    if(typeof item === 'string' || typeof item === 'number' ){

      price.original = item as string;
    }
    if(item && typeof item === 'object'){
      price.original = item.original;
      price.special = item.special;
      price.currency = item.currency;
    }
  }

  return price;
}

export interface ProductItem extends Data {
  // name:string,
  // key:string,
  title: MultiLingualText;
  description: MultiLingualText;
  shortDescription: MultiLingualText;
  price: Price;
  brand: BrandItem;
  brandId: string;
  productId: string;
  primaryCategory: string| CategoryItem;
  primaryCategoryObject: CategoryItem;
  secondaryCategory: string| CategoryItem;
  secondaryCategoryObject: CategoryItem;
  primaryAttributes: ProductAttributeInterface[];
  secondaryAttributes: ProductAttributeInterface[];
  status: ItemStatus;

  media: ProductMediaInterface[];

  variations: {[key:string]:LegacyProductVariationInterface};

  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
}

export enum ProductType {
  'number',
  'decimal',
  'textField',
  'textBox',
  'dropDown',
  'dropDownMulti',
  'checkBox',
  'radioBox',
  'color',
}

export interface ProductRequestInterface extends ItemRequest<ProductItem> {
  addMedia: MapIdToItemType<ProductItem>;
  setDefaultMedia: MapIdToItemType<ProductItem>;
  addVariation: MapItemToItemType<ProductItem, LegacyProductVariationInterface>;
  editVariation: MapItemToItemType<ProductItem, LegacyProductVariationInterface>;
  deleteVariation: MapIdToItemType<ProductItem>;
}
export interface ProductManagerInterface extends ItemManager<ProductItem> {
  request: ProductRequestInterface;
}

export interface ProductVariationInterface{
  variationId: IdObject;
  name: string,
  title: MultiLingualText;
  price: Price;
  inheritMediaFrom: number;
  mergeAttributes: AttributeItem[]
  attributes: {[key:string]:MultiLingualText}

}


export function ProductVariation(item:LegacyProductVariationInterface):ProductVariationInterface;

export function ProductVariation(item:ProductVariationInterface):ProductVariationInterface;

export function ProductVariation(item:LegacyProductVariationInterface|ProductVariationInterface):ProductVariationInterface {

  let variationId: string = '';
  let name: string = '';
  let title: MultiLingualText = {} as MultiLingualText;
  // let price: Price = {} as Price;
  let inheritMediaFrom: number = 0;
  let mergeAttributes: AttributeItem[] = [];
  let attributes: {[key:string]:MultiLingualText} = {};


  let model:ProductVariationInterface = {
    variationId,
    name,
    title,
    price : {} as Price,
    inheritMediaFrom,
    mergeAttributes,
    attributes
  };


  let legacy = item as any;

  if(typeof legacy.attributeId !== 'undefined'){
    item = item as LegacyProductVariationInterface;
    model.name = item.name;
      // item.attributeId;
  }else{
    item = item as ProductVariationInterface;

    model.inheritMediaFrom = Convert.toNumber(item.inheritMediaFrom);
    model.price = price(item.price);
    model.title = Convert.toMLText(item.title);
    if(typeof item.mergeAttributes !== 'undefined' && item.mergeAttributes.length > 0){

      model.mergeAttributes = Convert.toArrayObject(Attribute.mapper, item.mergeAttributes);

    }else{
      if(typeof item.attributes !== 'undefined' && item.attributes){

        console.log(item.attributes)
        Object.entries(item.attributes).forEach((k, v : any)=>{
          console.log(k, v)
          model.mergeAttributes.push(
              Attribute.mapper({
                title: Convert.toMLText(v),
                name: k
              })
          )
        })
      }

    }



    // model.attributes = Convert.toObject(function (item) {
    //
    // },item.attributes )
  }


  return model;
}

export const Product: ProductManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: 'GET',
        url: `/pim/product/list?page=${page}&perPage=${perPage}`,
      });
    },
    get: id => {
      return instance.request({
        method: 'GET',
        // url: `/pim/product/${getId(id)}/get`,
        url: `/pim/product/${id}/get`,
      });
    },
    create: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/product/add`,
        data: Product.mapper(item),
      });
    },
    update: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/product/${item.productId}/edit`,
        data: Product.mapper(item),
      });
    },
    delete: id => {
      return instance.request({
        method: 'POST',
        url: `/pim/product/${getId(id)}/delete`,
      });
    },
    addMedia: (child, parent) => {
      return instance.request({
        method: 'POST',
        url: `/pim/product/${parent}/media/add`,
        data: {
          attributes: [
            {
              _id: child,
              group: 'default',
              sort: {
                fa: 1,
              },
            },
          ],
        },
      });
    },
    setDefaultMedia: (child, parent) => {
      return instance.request({
        method: 'POST',
        url: `/pim/product/${parent}/media/add`,
        data: {
          attributes: [
            {
              _id: child,
              group: 'default',
              sort: {
                fa: 1,
              },
            },
          ],
        },
      });
    },
    addVariation: (child, parent) => {
      let model = LegacyProductVariationModel(child)
      return instance.request({
        method: 'POST',
        url: `/pim/product/${parent}/variation/add`,
        data: model,
      });
    },
    editVariation: (child, parent) => {
      let model = LegacyProductVariationModel(child)
      return instance.request({
        method: 'POST',
        url: `/pim/product/${parent}/variation/add`,
        data: model,
      });
    },
    deleteVariation: (child, parent) => {
      return instance.request({
        method: 'POST',
        url: `/pim/product/${parent}/variation/add`,
        data: {
          variationId: child
        },
      });
    },
  },

  mapper: item => {
    type TodoKeys = keyof ProductItem;
    let a: ProductItem;
    const p = function(t?: typeof item) {
      console.log('hello', item);
    };
    if(typeof item.primaryCategory === 'object' && item.primaryCategory){
      item.primaryCategoryObject  = item.primaryCategory;
      item.primaryCategory = Convert.toString(item.primaryCategory._id);
    }
    if(typeof item.secondaryCategory === 'object' && item.secondaryCategory){
      item.secondaryCategoryObject  = item.secondaryCategory;
      item.secondaryCategory = Convert.toString(item.secondaryCategory._id);
    }
    if(typeof item.brand === 'object' && item.brand){
      item.brandId = Convert.toString(item.brand._id);
    }
    // if(typeof item.secondaryCategory !== 'undefined' && item.secondaryCategory){
    //   item.secondaryCategory = Convert.toString(item.secondaryCategory._id);
    // }
    let title  = Convert.toMLText(item.title);
    // p(item);
    return {
      id: Convert.toString(item._id),
      _id: Convert.toString(item._id),
      productId: Convert.toString(item.productId),

      title: Convert.toMLText(item.title),
      name: Convert.toString(title[getDefaultLanguage()]),
      description: Convert.toMLText(item.description),
      shortDescription: Convert.toMLText(item.shortDescription),

      media: Convert.toArrayObject<ProductMediaInterface>(ProductMediaModel, item.media),
      price: Convert.toObject<Price>(price, item.price),
      brandId: Convert.toString(item.brandId),
      brand:BrandModel(item.brand),

      primaryCategory: Convert.toString(item.primaryCategory),
      secondaryCategory: Convert.toString(item.secondaryCategory),

      primaryCategoryObject: CategoryModel(item.primaryCategoryObject),
      secondaryCategoryObject: CategoryModel(item.secondaryCategoryObject),


      // primaryAttributes: new ProductAttribute(item.primaryAttributes),
      // secondaryAttributes: new ProductAttribute(item.secondaryAttributes),
      primaryAttributes: Convert.toArrayClass<ProductAttributeInterface>(ProductAttributeModel, item.primaryAttributes),
      secondaryAttributes: Convert.toArrayClass<ProductAttributeInterface>(ProductAttributeModel,item.secondaryAttributes),
      status: Convert.toEnum<ItemStatus>(ItemStatus, item.status),
      variations: typeof item.variations !== 'undefined' && item.variations ? item.variations : {},//Convert.toArrayClass<LegacyProductVariationInterface>(LegacyProductVariationModel, item.variations),
      //
      // title:MultiLingualText,
      // description:MultiLingualText,
      // shortDescription:MultiLingualText,
      // price:string,
      // brandId:string,
      // primaryCategory:string,
      // secondaryCategory:string,
      // primaryAttributes:string,
      // secondaryAttributes:string,
      //

      key: Convert.toString(item.key),
      nameTranslations: Convert.toMLText(item.nameTranslations),
      seoTexts: Convert.toMLText(item.seoTexts),
      hoverTexts: Convert.toMLText(item.hoverTexts),
      attrType: Convert.toEnum<ProductType>(ProductType, item.attrType),
      defaultValue: Convert.toString(item.defaultValue),
      mandatory: Convert.toBool(item.mandatory),
      options: Convert.toMLArray(item.options),
      variationAllowed: Convert.toBool(item.variationAllowed),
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
      return getItem<ProductItem>(response, Product.mapper);
    },
    getList: response => {
      return getList<ProductItem>(response, Product.mapper);
    },
  },
};
