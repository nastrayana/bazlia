import { Convert, getItem, getList, ItemStatus, MultiLingualArray, MultiLingualText } from './datalist';
import instance from './index';
import { Data, getId, ItemManager } from './Lib/Item';
import { AttributeSet, AttributeSetItem, AttributeSetObject } from './attribute-set';
import { price, Price } from './product';
import { AttributeItem } from './attribute';
//
//
// export interface VariationItem extends Data {
//   // name:string,
//   // key:string,
//   variationId: string;
//   attributes: AttributeItem[];
//   hashedKey: string;
//   title: string;
//   price: Price;
//   media: ImageBitmap;
//   stock: number;
//   status: ItemStatus;
//   inheritMediaFrom: string;
//   updatedBy?: string;
//   createdBy?: string;
//   createdAt?: string;
//   updatedAt?: string;
//   deletedAt?: string;
//
// }
//
// export enum VariationType {
//   'number',
//   'decimal',
//   'textField',
//   'textBox',
//   'dropDown',
//   'dropDownMulti',
//   'checkBox',
//   'radioBox',
//   'color',
// }
//
// export interface VariationManagerInterface extends ItemManager<VariationItem> {}
//
// export const Variation: VariationManagerInterface = {
//   request: {
//     list: ({ page, perPage }) => {
//       return instance.request({
//         method: 'GET',
//         url: `/pim/variations/list?page=${page}&perPage=${perPage}`,
//       });
//     },
//     get: id => {
//       return instance.request({
//         method: 'GET',
//         url: `/pim/variations/${getId(id)}`,
//       });
//     },
//     create: item => {
//       return instance.request({
//         method: 'POST',
//         url: `/pim/variations/add`,
//         data: Variation.mapper(item),
//       });
//     },
//     update: item => {
//       return instance.request({
//         method: 'POST',
//         url: `/pim/variations/${getId(item._id)}/edit`,
//         data: Variation.mapper(item),
//       });
//     },
//     delete: id => {
//       return instance.request({
//         method: 'POST',
//         url: `/pim/variations/${getId(id)}/delete`,
//       });
//     },
//   },
//   mapper: item => {
//     return {
//       id: Convert.toString(item._id),
//       _id: Convert.toString(item._id),
//       name: Convert.toString(item.name),
//
//       title: Convert.toMLText(item.title),
//       description: Convert.toMLText(item.description),
//       shortDescription: Convert.toMLText(item.shortDescription),
//
//       price: Convert.toObject<Price>(price, item.price),
//       brandId: Convert.toString(item.brandId),
//       primaryCategory: Convert.toString(item.primaryCategory),
//       secondaryCategory: Convert.toString(item.secondaryCategory),
//       primaryAttributes: Convert.toArrayObject<AttributeSetItem>(AttributeSet.mapper, item.primaryAttributes),
//       secondaryAttributes: Convert.toArrayObject<AttributeSetItem>(AttributeSet.mapper, item.secondaryAttributes),
//       status: Convert.toEnum<ItemStatus>(ItemStatus, item.status),
//       //
//       // title:MultiLingualText,
//       // description:MultiLingualText,
//       // shortDescription:MultiLingualText,
//       // price:string,
//       // brandId:string,
//       // primaryCategory:string,
//       // secondaryCategory:string,
//       // primaryAttributes:string,
//       // secondaryAttributes:string,
//       //
//
//       key: Convert.toString(item.key),
//       nameTranslations: Convert.toMLText(item.nameTranslations),
//       seoTexts: Convert.toMLText(item.seoTexts),
//       hoverTexts: Convert.toMLText(item.hoverTexts),
//       attrType: Convert.toEnum<VariationType>(VariationType, item.attrType),
//       defaultValue: Convert.toString(item.defaultValue),
//       mandatory: Convert.toBool(item.mandatory),
//       options: Convert.toMLArray(item.options),
//       variationAllowed: Convert.toBool(item.variationAllowed),
//       printerFormat: Convert.toMLText(item.printerFormat),
//       updatedBy: '',
//       createdBy: '',
//       createdAt: '',
//       updatedAt: '',
//       deletedAt: '',
//     };
//   },
//   entity: {
//     getItem: response => {
//       return getItem<VariationItem>(response, Variation.mapper);
//     },
//     getList: response => {
//       return getList<VariationItem>(response, Variation.mapper);
//     },
//   },
// };
