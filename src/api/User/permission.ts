import {
  Convert,
  getItem, getList
} from "../datalist";
import instance from "../index";
import { Data, getId, ItemManager } from "../Lib/Item";


export interface PermissionItem extends Data {
  key: string;
  title: string;
  data?: PermissionItem;
}

export const PermissionModel = function(item: PermissionItem| string): PermissionItem {

  let model:PermissionItem = {} as PermissionItem;


  if(typeof item === 'string'){

    model.key = item

    return PermissionModel(model);

  }else{

    if(typeof item.data !== 'undefined' && item.data){
      item = item.data;
    }

    model._id = Convert.toString(item.key);
    model.id = Convert.toString(item.key);
    model.name = Convert.toString(item.key);
    model.key = Convert.toString(item.key);
    model.title= Convert.toString(item.title);
  }



  return  model;
};


export interface PermissionManagerInterface extends ItemManager<PermissionItem> {}

export const Permission: PermissionManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: "GET",
        url:
            process.env.REACT_APP_API_USER +
            `/permission/list?page=${page}&perPage=${perPage}&direction=1`
      });
    },
    get: id => {
      return instance.request({
        method: "GET",
        url:
            process.env.REACT_APP_API_USER +
            `/permission/get?key=${getId(id)}`
      });
    },
    getById: id => {
      return instance.request({
        method: "GET",
        url:
            process.env.REACT_APP_API_USER +
            `/permission/get?key=${getId(id)}`
      });
    },
    create: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/order/add`,
        data: Permission.mapper(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/order/${getId(item._id)}/edit`,
        data: Permission.mapper(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/order/${getId(id)}/delete`
      });
    }
  },
  mapper: PermissionModel,
  entity: {
    getItem: response => {
      return getItem<PermissionItem>(response, Permission.mapper);
    },
    getList: response => {
      return getList<PermissionItem>(response, Permission.mapper);
    },
    getLink: item => {
      return `/user/role/${getId(item.key)}/edit`;
    }
  }
};
