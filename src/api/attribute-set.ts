import { Convert, getItem, getList, ItemStatus, MultiLingualArray, MultiLingualText } from './datalist';
import instance from './index';
import { Data, getId, ItemManager, ItemRequest, MapIdToItemType } from './Lib/Item';
import { Attribute, AttributeItem } from './attribute';

export interface AttributeSetItem extends Data {
  key: string;
  nameTranslations: MultiLingualText;
  status: ItemStatus;
  createdAt?: string;
  updatedAt?: string;
  attributes?: AttributeItem[];
}

export interface AttributeSetObject {
  [key: string]: AttributeSetItem;
}

export interface AttributeSetRequestInterface extends ItemRequest<AttributeSetItem> {
  addAttribute: MapIdToItemType<AttributeSetItem>;
  deleteAttribute: MapIdToItemType<AttributeSetItem>;
}
export interface AttributeSetManagerInterface extends ItemManager<AttributeSetItem> {
  request: AttributeSetRequestInterface;
}

export const AttributeSet: AttributeSetManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: 'GET',
        url: `/pim/attribute-set/list?page=${page}&perPage=${perPage}`,
      });
    },
    get: id => {
      return instance.request({
        method: 'GET',
        url: `/pim/attribute-set/get?field=_id&value=${getId(id)}`,
      });
    },
    create: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/attribute-set/add`,
        data: AttributeSet.mapper(item),
      });
    },
    update: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/attribute-set/${getId(item._id)}/edit`,
        data: AttributeSet.mapper(item),
      });
    },
    delete: id => {
      return instance.request({
        method: 'POST',
        url: `/pim/attribute-set/${getId(id)}/delete`,
      });
    },
    addAttribute: (child, parent) => {
      return instance.request({
        method: 'POST',
        url: `/pim/attribute-set/${parent}/attributes/add`,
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
    deleteAttribute: (child, parent) => {
      return instance.request({
        method: 'POST',
        url: `/pim/attribute-set/${parent}/attributes/delete`,
        data: {
          attributes: [child],
        },
      });
    },
  },
  mapper: item => {
    return {
      id: Convert.toStringID(item._id),
      _id: Convert.toStringID(item._id),
      name: Convert.toString(item.name),
      key: Convert.toString(item.key),
      nameTranslations: Convert.toMLText(item.nameTranslations),
      status: Convert.toEnum<ItemStatus>(ItemStatus, item.status),
      attributes: Convert.toArrayObject<AttributeItem>(Attribute.mapper, item.attributes),
      createdAt: '',
      updatedAt: '',
    };
  },
  entity: {
    getItem: response => {
      return getItem<AttributeSetItem>(response, AttributeSet.mapper);
    },
    getList: response => {
      return getList<AttributeSetItem>(response, AttributeSet.mapper);
    },
  },
};
// export const addAttributeToAttributeSetRequest= function (attributeSetId:string, attributeId:string):Promise<ResponseData<DataItem<AttributeSet>>> {
//   return instance.request({
//     method: 'POST',
//     url: `/pim/attribute-set/${attributeSetId}/attributes/add`,
//     data:{
//       attributes:[{
//         _id:attributeId,
//         group: "default",
//         sort: {
//           fa:1
//         }
//       }]
//     }
//   });
// }
//
// export const deleteAttributeToAttributeSetRequest= function (attributeSetId:string, attributeId:string):Promise<ResponseData<DataItem<AttributeSet>>> {
//   return instance.request({
//     method: 'POST',
//     url: `/pim/attribute-set/${attributeSetId}/attributes/delete`,
//     data:{
//       attributes:[
//         attributeId
//       ]
//     }
//   });
// }

//
//
//
// import {
//   Convert, Data,
//   DataItem,
//   DataList,
//   getItem,
//   getList, ItemStatus,
//   MultiLingualArray,
//   MultiLingualText,
//   ResponseData
// } from "./datalist";
// import instance from "./index";
// import { ToastContainer } from "react-toastr";
// import {attribute, Attribute, AttributeItem} from "./attribute";
//
//
// export interface AttributeSet extends Data{
//
//   id:string|number,
//   name:string,
//   key:string,
//   nameTranslations:MultiLingualText,
//   status:ItemStatus,
//   createdAt?:string,
//   updatedAt?:string,
//   attributes?:Attribute[]
// }
//
// export const attributeSet = function (item:AttributeSet|any):AttributeSet {
//
//   return {
//     id: Convert.toStringID(item._id),
//     _id: Convert.toStringID(item._id),
//     name: Convert.toString(item.name),
//     key: Convert.toString(item.key),
//     nameTranslations: Convert.toMLText(item.nameTranslations),
//     status: Convert.toEnum<ItemStatus>(ItemStatus, item.status),
//     attributes: Convert.toArrayObject<Attribute>(attribute, item.attributes),
//     createdAt: '',
//     updatedAt: '',
//   }
// }
//
//
// export const getAttributeSetListFromApi = function (page: number, perPage: number):Promise<ResponseData<DataList<AttributeSet>>> {
//   return instance.request({
//     method: 'GET',
//     url: `/pim/attribute-set/list?page=${page}&perPage=${perPage}`,
//   });
// }
//
//
// export const getAttributeSetList = function ( response?: ResponseData<DataList<AttributeSet>>):DataList<AttributeSet> {
//
//   return getList<AttributeSet>(response,attributeSet);
//
// }
//
// export const getAttributeSet = function ( response?: ResponseData<DataItem<AttributeSet>>):DataItem<AttributeSet> {
//
//   return getItem<AttributeSet>(response,attributeSet);
//
// }
//
//
//
//
// export const getAttributeSetFromApi = function (id:string):Promise<ResponseData<DataItem<AttributeSet>>> {
//   return instance.request({
//     method: 'GET',
//     url: `/pim/attribute-set/get?field=_id&value=${id}`
//   });
// }
//
// export const createAttributeSetRequest = function (item:AttributeSet):Promise<ResponseData<DataItem<AttributeSet>>> {
//   return instance.request({
//     method: 'POST',
//     url: `/pim/attribute-set/add`,
//     data:attributeSet(item)
//   });
// }
// export const updateAttributeSetRequest= function (item:AttributeSet):Promise<ResponseData<DataItem<AttributeSet>>> {
//   return instance.request({
//     method: 'POST',
//     url: `/pim/attribute-set/${item._id}/edit`,
//     data:attributeSet(item)
//   });
// }

// export const UpdateAction:ApiRequestAction<AttributeSet> = function(item, request, setValue, setError, message){
//
// }

// interface ApiInterface<T> {
//   UpdateAction:(ApiAction<T>)
// }
// //
// // export const Api:ApiInterface<AttributeSet> = {
// //   UpdateAction : function (item, setValue, setError, message) {
// //
// //     ParseApiRequestAction(updateAttributeSetRequest(item), setValue, )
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
