import { AxiosError } from 'axios';
import cookies from 'js-cookie';

import instance from 'api';
import { needAuthentication } from 'api/utils';

import { Convert, getItem, getList, ItemStatus, MultiLingualArray, MultiLingualText } from './datalist';
// import instance from './index';
import { Data, getId, ItemManager } from './Lib/Item';

export function login({ username, password }: { username: string; password: string }) {
  return instance
    .request({
      method: 'POST',
      url: 'api/back-office/user/login',
      data: {
        username,
        password,
      },
    })
    .then(resp => {
      const {
        data: { attributes },
      } = resp.data;
      cookies.set('userCredentials', attributes);
      instance.defaults.headers['Authorization'] = `Bearer ${attributes.accessToken}`;
      return resp.data;
    })
    .catch((err: AxiosError) => {
      console.log(err.request);
      throw err;
    });
}

export const signUp = ({ username }: { username: string }) => {
  return instance.request({
    method: 'POST',
    url: 'api/pwa/user/register',
    data: {
      mobile: username,
      firstName: 'name',
      lastName: 'name',
      password: '123456',
    },
  });
};

export const getUserList = needAuthentication(function({ page, perPage }: { page: number; perPage: number }) {
  return instance.request({
    url: `api/back-office/user/list?page=${page}&perPage=${perPage}`,
  });
});

export const forgetPasswordRequest = ({ username }: { username: string }) => {
  return instance.request({
    method: 'POST',
    url: `/user/forgot-password`,
    data: {
      identifier: username,
    },
  });
};

export interface UserItem extends Data {
  key: string;
  nameTranslations: MultiLingualText;
  description: MultiLingualText;
  status: ItemStatus;
  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}
export interface UserManagerInterface extends ItemManager<UserItem> {}

export const User: UserManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: 'GET',
        url: `/pim/user/list?page=${page}&perPage=${perPage}`,
      });
    },
    get: id => {
      return instance.request({
        method: 'GET',
        url: `/pim/user/get?field=_id&value=${getId(id)}`,
      });
    },
    create: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/user/add`,
        data: User.mapper(item),
      });
    },
    update: item => {
      return instance.request({
        method: 'POST',
        url: `/pim/user/${getId(item._id)}/edit`,
        data: User.mapper(item),
      });
    },
    delete: id => {
      return instance.request({
        method: 'POST',
        url: `/pim/user/${getId(id)}/delete`,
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
      description: Convert.toMLText(item.description),
      status: Convert.toEnum(ItemStatus, item.status),
      updatedBy: '',
      createdBy: '',
      createdAt: '',
      updatedAt: '',
    };
  },
  entity: {
    getItem: response => {
      return getItem<UserItem>(response, User.mapper);
    },
    getList: response => {
      return getList<UserItem>(response, User.mapper);
    },
  },
};
