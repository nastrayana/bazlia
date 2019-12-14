import {
  Convert,
  getItem, getList
} from "../datalist";
import instance from "../index";
import { Data, getId, ItemManager } from "../Lib/Item";
import {PermissionItem, PermissionModel} from "./permission";

export interface RoleItem extends Data {
  key: string;
  title: string;
  permissions: PermissionItem[];
  data?: RoleItem;
}
export const RoleModel = function(item: RoleItem): RoleItem {

  let model:RoleItem = {} as RoleItem;


  if(typeof item.data !== 'undefined' && item.data){
      item = item.data;
  }


  model._id = Convert.toString(item.key);
  model.id = Convert.toString(item.key);
  model.name = Convert.toString(item.key);
  model.key = Convert.toString(item.key);
  model.title= Convert.toString(item.title);
  model.permissions =  Convert.toArrayObject<PermissionItem>(PermissionModel, item.permissions);

  return  model;
};

export interface RolePayloadItem {
  key: string;
  title: string;
  permissions: string[];
}
export const RolePayloadModel = function(item: RoleItem|RolePayloadItem): RolePayloadItem {

  let model:RolePayloadItem = {} as RolePayloadItem;
  let tmp:RoleItem|RolePayloadItem;
  model.permissions = [];

  model.key = Convert.toString(item.key);

  model.title= Convert.toString(item.title);

  tmp = item as RoleItem;

  tmp.permissions.forEach(function (v) {
    model.permissions.push(v.key);
  })

  return  model;
};

export interface RoleManagerInterface extends ItemManager<RoleItem> {}

export const Role: RoleManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: "GET",
        url:
            process.env.REACT_APP_API_USER +
            `/role/list?page=${page}&perPage=${perPage}&direction=1`
      });
    },
    get: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_USER +
          `/role/get?key=${getId(id)}`
      });
    },
    getById: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_USER +
            `/role/get?key=${getId(id)}`
      });
    },
    create: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/role/add`,
        data: RolePayloadModel(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/role/edit`,
        data: RolePayloadModel(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + `/role/delete`,
        data: {key:id}
      });
    }
  },
  mapper: RoleModel,
  entity: {
    getItem: response => {
      return getItem<RoleItem>(response, Role.mapper);
    },
    getList: response => {
      return getList<RoleItem>(response, Role.mapper);
    },
    getLink: item => {
      return `/user/role/${getId(item.key)}/edit`;
    }
  }
};
