import {
  Convert,
  getDefaultLanguage,
  getItem,
  getList,
  ItemStatus,
  MultiLingualArray,
  MultiLingualText
} from "./datalist";
import instance from "./index";
import {
  Data,
  getId,
  IdObject,
  ItemManager,
  ItemRequest,
  MapIdToItemType,
  MapItemToItemType
} from "./Lib/Item";
import {
  ProductAttributeInterface,
  ProductAttributeModel,
  AttributeType,
  AttributeObjectInterface,
  AttributeInterface,
  Attribute,
  ImageFileInterface,
  ImageFileModel
} from "./attribute";
import { Category, CategoryItem, CategoryModel } from "./category";
import { BrandItem, BrandModel } from "./brand";
import { type } from "os";
import {
  ProductVariation,
  ProductVariationInterface,
  ProductVariationPayloadInterface,
  ProductVariationPayloadModel
} from "./Product/variation";

export interface Price {
  original: string;
  special: string;
  currency: string;
}
export function price(item: Price | undefined | null | string | number): Price {
  const price: Price = {
    original: "",
    special: "",
    currency: ""
  };
  if (typeof item !== "undefined") {
    if (typeof item === "string" || typeof item === "number") {
      price.original = item as string;
    }
    if (item && typeof item === "object") {
      price.original = item.original;
      price.special = item.special;
      price.currency = item.currency;
    }
  }

  return price;
}

export enum ProductType {
  "number",
  "decimal",
  "textField",
  "textBox",
  "dropDown",
  "dropDownMulti",
  "checkBox",
  "radioBox",
  "color"
}

export interface ProductRequestInterface extends ItemRequest<ProductItem> {
  addMedia: MapIdToItemType<ProductItem>;
  setDefaultMedia: MapIdToItemType<ProductItem>;
  addVariation: MapItemToItemType<
    ProductItem,
    ProductVariationPayloadInterface
  >;
  editVariation: MapItemToItemType<
    ProductItem,
    ProductVariationPayloadInterface
  >;
  deleteVariation: MapIdToItemType<ProductItem>;
}
export interface ProductManagerInterface extends ItemManager<ProductItem> {
  request: ProductRequestInterface;
}

export interface ProductItem extends Data {
  name: string;
  // key:string,
  title: MultiLingualText;
  description: MultiLingualText;
  // shortDescription: MultiLingualText;
  // price: Price;
  brand?: BrandItem;
  brandId?: string;
  productId: number | string;
  primaryCategory: string | CategoryItem;
  secondaryCategory?: string | CategoryItem;
  primaryAttributes: ProductAttributeInterface[];
  secondaryAttributes?: ProductAttributeInterface[];
  status: ItemStatus;

  media: ImageFileInterface[];

  variations: ProductVariationInterface[];

  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
}

export function ProductModel(item: ProductItem): ProductItem {
  let model: ProductItem = {} as ProductItem;

  if (typeof item.primaryCategory === "object" && item.primaryCategory) {
    model.primaryCategory = Convert.toString(getId(item.primaryCategory._id));
  }

  if (typeof item.primaryCategory === "string") {
    model.primaryCategory = Convert.toString(item.primaryCategory);
  }

  if (typeof item.secondaryCategory === "object" && item.secondaryCategory && item.secondaryCategory.id) {
    model.secondaryCategory = Convert.toString(
      getId(item.secondaryCategory._id)
    );
  }

  if (typeof item.secondaryCategory === "string") {
    model.secondaryCategory = Convert.toString(item.secondaryCategory);
  }

  if (typeof item.brandId !== "undefined") {
    model.brandId = Convert.toString(item.brandId);

    if (typeof item.brand === "object" && item.brand) {
      model.brandId = Convert.toString(getId(item.brand._id));
    }
  } else {
    if (typeof item.brand === "object" && item.brand) {
      model.brand = BrandModel(item.brand);
      model.brandId = Convert.toString(getId(item.brand._id));
    }
  }

  model.name = Convert.toString(item.productId);

  model.productId = Convert.toNumber(item.productId);

  model.id = Convert.toStringID(item._id);

  model._id = Convert.toStringID(item._id);

  model.title = Convert.toMLText(item.title);

  model.description = Convert.toMLText(item.description);

  // if(typeof item.shortDescription !== 'undefined' && item.shortDescription) {
  //   model.shortDescription = Convert.toMLText(item.shortDescription);
  // }

  model.media = Convert.toArrayObject<ImageFileInterface>(
    ImageFileModel,
    item.media
  );

  // model.price = Convert.toObject<Price>(price, item.price);

  model.primaryAttributes = Convert.toArrayClass<ProductAttributeInterface>(
    ProductAttributeModel,
    item.primaryAttributes
  );

  if (
    typeof item.secondaryAttributes !== "undefined" &&
    item.secondaryAttributes
  ) {
    model.secondaryAttributes = Convert.toArrayClass<ProductAttributeInterface>(
      ProductAttributeModel,
      item.secondaryAttributes
    );
  }

  model.status = Convert.toEnum<ItemStatus>(ItemStatus, item.status);

  console.log(item.variations);

  if (typeof item.variations !== "undefined" && item.variations) {
    item.variations = !Array.isArray(item.variations)
      ? Object.values(item.variations)
      : item.variations;
  }

  model.variations = Convert.toArrayObject(ProductVariation, item.variations);

  return model;
}

export interface ProductItemAttributePayload {
  _id: string;
  value: MultiLingualArray;
}
export interface ProductItemAttributePayload {
  _id: string;
  value: MultiLingualArray;
}

export function ProductItemAttributePayloadModel(
  item: AttributeInterface
): ProductItemAttributePayload;
export function ProductItemAttributePayloadModel(
  item: ProductItemAttributePayload
): ProductItemAttributePayload;
export function ProductItemAttributePayloadModel(
  item: ProductAttributeInterface
): ProductItemAttributePayload;
export function ProductItemAttributePayloadModel(
  item:
    | AttributeInterface
    | ProductItemAttributePayload
    | ProductAttributeInterface
): ProductItemAttributePayload {
  let model: ProductItemAttributePayload = {} as ProductItemAttributePayload;
  model._id = Convert.toStringID(item._id);
  model.value = Convert.toMLArray(item.value);
  return model;
}
export interface ProductItemPayload {
  _id: IdObject;
  title: MultiLingualText;
  description: MultiLingualText;
  // shortDescription: MultiLingualText;
  price: Price;
  brandId?: string;
  productId: string;
  primaryCategory: string;
  secondaryCategory?: string;
  primaryAttributes: ProductItemAttributePayload[];
  secondaryAttributes?: ProductItemAttributePayload[];
  status: ItemStatus;

  media: ImageFileInterface[];

  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
}

export function ProductItemPayloadModel(
  item: ProductItemPayload | ProductItem
): ProductItemPayload {
  let model: ProductItemPayload = {} as ProductItemPayload;

  if (typeof item.primaryCategory === "object" && item.primaryCategory) {
    model.primaryCategory = Convert.toString(getId(item.primaryCategory._id));
  }

  if (typeof item.primaryCategory === "string") {
    model.primaryCategory = Convert.toString(item.primaryCategory);
  }

  if (typeof item.secondaryCategory === "object" && item.secondaryCategory) {
    model.secondaryCategory = Convert.toString(
      getId(item.secondaryCategory._id)
    );
  }

  if (typeof item.secondaryCategory === "string") {
    model.secondaryCategory = Convert.toString(item.secondaryCategory);
  }

  if (typeof item.brandId !== "undefined") {
    model.brandId = Convert.toString(item.brandId);
  }

  model.productId = Convert.toString(item.productId);

  model._id = Convert.toStringID(item._id);

  model.title = Convert.toMLText(item.title);

  model.description = Convert.toMLText(item.description);

  // if(typeof item.shortDescription !== 'undefined' && item.shortDescription) {
  //   model.shortDescription = Convert.toMLText(item.shortDescription);
  // }
  //

  model.media = Convert.toArrayObject<ImageFileInterface>(
    ImageFileModel,
    item.media
  );

  // model.price = Convert.toObject<Price>(price, item.price);

  model.status = Convert.toEnum<ItemStatus>(ItemStatus, item.status);

  if (typeof item.title !== "undefined") {
    item = item as ProductItem;

    model.primaryAttributes = Convert.toArrayObject<
      ProductItemAttributePayload,
      ProductAttributeInterface
    >(ProductItemAttributePayloadModel, item.primaryAttributes);

    if (
      typeof item.secondaryAttributes !== "undefined" &&
      item.secondaryAttributes
    ) {
      model.secondaryAttributes = Convert.toArrayObject<
        ProductItemAttributePayload,
        ProductAttributeInterface
      >(ProductItemAttributePayloadModel, item.secondaryAttributes);
    }
  } else {
    item = item as ProductItemPayload;
    model = item;
    model.primaryAttributes = Convert.toArrayObject<
      ProductItemAttributePayload,
      ProductItemAttributePayload
    >(ProductItemAttributePayloadModel, item.primaryAttributes);
    if (
      typeof item.secondaryAttributes !== "undefined" &&
      item.secondaryAttributes
    ) {
      model.secondaryAttributes = Convert.toArrayObject<
        ProductItemAttributePayload,
        ProductItemAttributePayload
      >(ProductItemAttributePayloadModel, item.secondaryAttributes);
    }
  }

  return model;
}

export const Product: ProductManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_PIM +
          `/product/list?page=${page}&perPage=${perPage}`
      });
    },
    get: id => {
      return instance.request({
        method: "GET",
        // url: process.env.REACT_APP_API_PIM+`/product/${getId(id)}/get`,
        url: process.env.REACT_APP_API_PIM + `/product/${id}/get`
      });
    },
    getById: id => {
      return instance.request({
        method: "GET",
        // url: process.env.REACT_APP_API_PIM+`/product/${getId(id)}/get`,
        url: process.env.REACT_APP_API_PIM + `/product/${id}/get`
      });
    },
    create: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/product/add`,
        data: ProductItemPayloadModel(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/product/${item.productId}/edit`,
        data: ProductItemPayloadModel(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/product/${getId(id)}/delete`
      });
    },
    addMedia: (child, parent) => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/product/${parent}/media/add`,
        data: {
          attributes: [
            {
              _id: child,
              group: "default",
              sort: {
                fa: 1
              }
            }
          ]
        }
      });
    },
    setDefaultMedia: (child, parent) => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/product/${parent}/media/add`,
        data: {
          attributes: [
            {
              _id: child,
              group: "default",
              sort: {
                fa: 1
              }
            }
          ]
        }
      });
    },
    addVariation: (child, parent) => {
      let model = ProductVariationPayloadModel(child);
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/product/${parent}/variation/add`,
        data: model
      });
    },
    editVariation: (child, parent) => {
      let model = ProductVariationPayloadModel(child);
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/product/${parent}/variation/add`,
        data: model
      });
    },
    deleteVariation: (child, parent) => {
      return instance.request({
        method: "POST",
        url:
          process.env.REACT_APP_API_PIM + `/product/${parent}/variation/delete`,
        data: {
          variationId: child
        }
      });
    }
  },

  mapper: ProductModel,
  entity: {
    getItem: response => {
      return getItem<ProductItem>(response, Product.mapper);
    },
    getList: response => {
      return getList<ProductItem>(response, Product.mapper);
    },
    getLink: item => {
      return `/pim/product/${item.productId}/edit`;
    }
  }
};
