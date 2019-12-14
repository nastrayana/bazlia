import {
  Convert,
  getDefaultLanguage,
  ItemStatus,
  MultiLingualArray,
  MultiLingualText
} from "../datalist";
import {
  AttributeInterface,
  ImageFileInterface,
  ImageFileModel,
  ProductVariationMediaInterface
} from "../attribute";
import { getId } from "../Lib/Item";

export type ProductVariationAttributeValues = {
  [key: string]: MultiLingualText;
};

export type ProductVariationAttributeObject = {
  _id: string;
  value: MultiLingualText;
};

export function ProductVariationAttributeObjectModel(
  item: AttributeInterface
): ProductVariationAttributeObject;
export function ProductVariationAttributeObjectModel(
  item: ProductVariationAttributeObject
): ProductVariationAttributeObject;
export function ProductVariationAttributeObjectModel(
  item: ProductVariationAttributeObject | AttributeInterface
): ProductVariationAttributeObject {
  let model: ProductVariationAttributeObject = {} as ProductVariationAttributeObject;

  let tmp: AttributeInterface | ProductVariationAttributeObject;

  model._id = Convert.toString();

  model.value = Convert.toMLText();

  console.log(item);

  if (typeof item !== "undefined") {
    tmp = item as AttributeInterface;

    if (typeof tmp.key !== "undefined") {
      if (Array.isArray(tmp.value)) {
        model.value = Convert.toMLText(
          tmp.value.length > 0 ? tmp.value.pop() : ""
        );
      }

      model._id = Convert.toString(getId(tmp._id));
    } else {
      tmp = item as ProductVariationAttributeObject;

      if (typeof tmp.value === "object") {
        model.value = Convert.toMLText(tmp.value);
      }

      model._id = Convert.toString(tmp._id);
    }
  }

  return model;
}

export interface ProductVariationInterface {
  _id: string;
  name: string;
  title: MultiLingualText;
  hashedKey: string;
  attributes: ProductVariationAttributeValues;
  variationId: number;
  createdAt: string;
  updatedAt: string;
  status: ItemStatus;
  inheritMediaFrom: number;
  media: ImageFileInterface[];
}

export interface ProductVariationPayloadInterface {
  title: MultiLingualText;
  attributes: ProductVariationAttributeObject[];
}

// export interface ProductVariationInterface {
//     title: MultiLingualText;
//     hashedKey: string
//     attributes: { [key: string]: MultiLingualText };
//     variationId: number
//     createdAt: string
//     updatedAt: string
//     status: ItemStatus;
//     inheritMediaFrom: number
//
// }

export function ProductVariationPayloadModel(
  item: ProductVariationPayloadInterface
): ProductVariationPayloadInterface;
export function ProductVariationPayloadModel(
  item: ProductVariationInterface
): ProductVariationPayloadInterface;

export function ProductVariationPayloadModel(
  item: ProductVariationInterface | ProductVariationPayloadInterface
): ProductVariationPayloadInterface {
  let model: ProductVariationPayloadInterface = {} as ProductVariationPayloadInterface;
  let tmp: ProductVariationPayloadInterface | ProductVariationInterface;
  model.attributes = [];
  model.title = Convert.toMLText();

  tmp = item as ProductVariationInterface;
  if (typeof tmp.variationId !== "undefined") {
    model.title = Convert.toMLText(tmp.title);

    if (typeof item.attributes !== "undefined" && tmp.attributes) {
      // model.attributes = Convert.toObject<{ [key: string]: MultiLingualText }>(item.attributes);
    }
  } else {
    tmp = item as ProductVariationPayloadInterface;

    model.title = Convert.toMLText(tmp.title);

    if (typeof tmp.attributes !== "undefined" && tmp.attributes) {
      model.attributes = Convert.toArrayObject<ProductVariationAttributeObject>(
        ProductVariationAttributeObjectModel,
        tmp.attributes
      );
    }
  }

  return model;
}

//
//
//
//
//
//
//
//
// // export function ProductVariationModel(item:LegacyProductVariationInterface):ProductVariationInterface;
// export function ProductVariationModel(item:ProductVariationInterface):ProductVariationInterface;
// export function ProductVariationModel(item:LegacyProductVariationInterface|ProductVariationInterface):ProductVariationInterface {
//
//     console.log(item);
//     let name: string = '';
//     let title: MultiLingualText = {} as MultiLingualText;
//     let value: string = '';
//     let stock: number = 0;
//     // let price: Price = {} as Price;
//     let inheritMediaFrom: number = 0;
//     let attrType: AttributeType = AttributeType.textBox;
//     let attributeId: string = '';
//     let mergeWith: ProductVariationAttributeInterface[] = [];
//
//
//     let model:ProductVariationInterface = {
//         title,
//         inheritMediaFrom
//
//     };
//
//
//     let legacy = item as any;
//
//     if(typeof legacy.attributeId !== 'undefined' && legacy.attributeId){
//         item = item as LegacyProductVariationInterface;
//         model.inheritMediaFrom = Convert.toNumber(item.inheritMediaFrom);
//         model.price = price(item.price);
//         model.title = Convert.toMLText(item.title);
//         model.stock = Convert.toNumber(item.stock);
//         model.attributeId = Convert.toString(item.attributeId);
//         model.value = Convert.toMLText(item.value)[getDefaultLanguage()];
//         // item.attributeId;
//     }
//     if(typeof legacy.attributes !== 'undefined' && legacy.attributes){
//         item = item as ProductVariationInterface;
//
//         model.inheritMediaFrom = Convert.toNumber(item.inheritMediaFrom);
//         model.price = price(item.price);
//         model.title = Convert.toMLText(item.title);
//
//         let attributes: AttributeInterface[]  = Convert.toArrayObject(Attribute.mapper, item.mergeAttributes);
//
//         let primaryAttribute = attributes.pop();
//
//
//         if(typeof primaryAttribute !== 'undefined'){
//             model.attributeId = Convert.toStringID(primaryAttribute.id);
//             // model.value = primaryAttribute.value[getDefaultLanguage()];
//             model.name = primaryAttribute.name;
//         }
//
//
//         // model.inheritMediaFrom = Convert.toNumber(item.inheritMediaFrom);
//         // model.price = price(item.price);
//         // model.title = Convert.toMLText(item.title);
//         model.mergeWith = Convert.toArrayObject<ProductVariationAttributeInterface,AttributeInterface>(ProductVariationAttribute, attributes);
//     }
//
//
//
//
//
//     return model;
//     // return {
//     //   name: Convert.toString(item.name),
//     //   title: Convert.toMLText(item.title),
//     //   price: price(item.price),
//     //   attributeId: Convert.toString(item.attributeId),
//     //   inheritMediaFrom: Convert.toNumber(item.inheritMediaFrom),
//     //   value: Convert.toString(item.value),
//     //   mergeWith: ProductVariationAttribute(item.mergeWith),
//     //   options: Convert.toMLArray(item.options),
//     //   attrType: Convert.toEnum<AttributeType>(AttributeType,item.attrType),
//     // };
// }

// export interface LegacyProductVariationInterface {
//     name: string,
//     title: MultiLingualText;
//     price: Price;
//     options: MultiLingualArray;
//     attributeId: string;
//     inheritMediaFrom: number;
//     stock: number;
//     value: string;
//     mergeWith: ProductVariationAttributeInterface;
//     attrType: AttributeType;
// }
//

// export function ProductVariation(
//   item: LegacyProductVariationInterface
// ): ProductVariationInterface;

export function ProductVariation(
  item: ProductVariationInterface
): ProductVariationInterface;

export function ProductVariation(
  item: ProductVariationInterface
): ProductVariationInterface {
  let model: ProductVariationInterface = {} as ProductVariationInterface;

  if (typeof item !== "undefined") {
    if (typeof item.variationId !== "undefined") {
      item = item as ProductVariationInterface;

      model.inheritMediaFrom = Convert.toNumber(item.inheritMediaFrom);
      model.title = Convert.toMLText(item.title);
      model.name = model.title[getDefaultLanguage()];
      model._id = Convert.toString(item.variationId);
      model.variationId = Convert.toNumber(item.variationId);
      model.hashedKey = Convert.toString(item.hashedKey);
      model.createdAt = Convert.toString(item.createdAt);
      model.updatedAt = Convert.toString(item.updatedAt);
      model.status = Convert.toEnum(ItemStatus, item.status);
      model.media = Convert.toArrayObject<ImageFileInterface>(
        ImageFileModel,
        item.media
      );
      if (typeof item.attributes !== "undefined" && item.attributes) {
        // model.attributes = Convert.toObject<{ [key: string]: MultiLingualText }>(item.attributes);
      }

      // model.attributes = Convert.toObject(function (item) {
      //
      // },item.attributes )
    }
  }

  return model;
}
