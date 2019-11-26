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
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  roles: string[];
  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  data?: UserItem;
}

export interface UserManagerInterface extends ItemManager<UserItem> {}

export const User: UserManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: 'GET',
        url: `/user/list?page=${page}&perPage=${perPage}`,
      });
    },
    get: id => {
      return instance.request({
        method: 'GET',
        url: `/user/get?field=_id&value=${getId(id)}`,
      });
    },
    create: item => {
      return instance.request({
        method: 'POST',
        url: `/user/add`,
        data: User.mapper(item),
      });
    },
    update: item => {
      return instance.request({
        method: 'POST',
        url: `/user/${getId(item._id)}/edit`,
        data: User.mapper(item),
      });
    },
    delete: id => {
      return instance.request({
        method: 'POST',
        url: `/user/${getId(id)}/delete`,
      });
    },
  },
  mapper: item => {
    return {
      id: Convert.toStringID(item.data._id),
      _id: Convert.toStringID(item.data._id),
      name: Convert.toString(item.data.mobile),
      key: Convert.toString(item.data.key),
      userId: Convert.toString(item.data.userId),
      firstName: Convert.toString(item.data.firstName),
      lastName: Convert.toString(item.data.lastName),
      mobile: Convert.toString(item.data.mobile),
      email: Convert.toString(item.data.email),
      roles: Convert.toArray(item.data.roles),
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
