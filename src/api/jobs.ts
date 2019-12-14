import {
  Convert,
  getItem,
  getList,
  ItemStatus,
  MultiLingualArray,
  MultiLingualText
} from "./datalist";
import instance from "./index";
import {
  CreateItemType,
  Data,
  getId,
  ItemManager,
  ItemRequest
} from "./Lib/Item";
import { PromiseDataItemResponseType } from "./Lib/Promise";

export interface JobsItem extends Data {
  name: string;
  title: string;
  cursor: string;
  info: JobsItemInfo;
  status: string;
  type: JobType;
  csvFile?: File;
  updatedBy?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}

export enum JobType {
  "attribute.csv.import" = "attribute.csv.import",
  "brands.csv.import" = "brands.csv.import",
  "category.csv.import" = "Category CSV Import",
  "product.csv.import" = "Product CSV Import",
  "inventory.csv.import" = "inventory.csv.import",
  "seller.sources.export" = "seller.sources.export"
}

export interface JobsItemInfo {
  rowsCount: string;
  successfulRows: string;
  errors: string[];
  type: string;
  file: JobsItemInfoFile;
}
export interface JobsItemInfoFile {
  fileName: string;
  filePath: string;
  md5Checksum: string;
  size: number;
  extension: string;
  createdAt: string;
  isDefault: boolean;
}

export const JobItemInfoModel = function(
  item: JobsItemInfo | null
): JobsItemInfo {
  const data: JobsItemInfo = {
    rowsCount: "",
    successfulRows: "",
    errors: [],
    type: "",
    file: JobItemInfoFileModel()
  };
  if (typeof item !== "undefined" && item != null) {
    data.rowsCount = Convert.toString(item.rowsCount);
    data.successfulRows = Convert.toString(item.successfulRows);
    data.errors = Convert.toArray<string>(item.errors);
    data.type = Convert.toString(item.type);
    data.file = JobItemInfoFileModel(item.file);
  }

  return data;
};
export const JobItemInfoFileModel = function(
  item?: JobsItemInfoFile | object | null
): JobsItemInfoFile {
  const data: JobsItemInfoFile = {
    fileName: "",
    filePath: "",
    md5Checksum: "",
    size: 0,
    extension: "",
    createdAt: "",
    isDefault: false
  };

  if (typeof item !== "undefined" && item != null) {
    data.fileName = Convert.toString(data.fileName);
    data.filePath = Convert.toString(data.filePath);
    data.md5Checksum = Convert.toString(data.md5Checksum);
    data.size = Convert.toNumber(data.size);
    data.extension = Convert.toString(data.extension);
    data.createdAt = Convert.toString(data.createdAt);
    data.isDefault = Convert.toBool(data.isDefault);
  }
  return data;
};

export interface JobItemManagerRequest<T extends Data> extends ItemRequest<T> {
  brand: { (file: FormData): PromiseDataItemResponseType<T> };
  attribute: { (file: FormData): PromiseDataItemResponseType<T> };
  product: { (file: FormData): PromiseDataItemResponseType<T> };
  category: { (file: FormData): PromiseDataItemResponseType<T> };
}

export interface JobItemManager extends ItemManager<JobsItem> {
  request: JobItemManagerRequest<JobsItem>;
}

export interface JobsManagerInterface extends JobItemManager {}

export const Jobs: JobsManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_PIM +
          `/jobs/list?page=${page}&perPage=${perPage}&sort[title]=-1`
      });
    },
    get: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_PIM +
          `/job/get?field=_id&value=${getId(id)}`
      });
    },
    getById: id => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_PIM +
          `/job/get?field=_id&value=${getId(id)}`
      });
    },
    create: (item: any) => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/product/csv/import`,
        data: item,
        headers: { "X-Requested-With": "XMLHttpRequest" }
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/jobs/${getId(item._id)}/edit`,
        data: Jobs.mapper(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/jobs/${getId(id)}/delete`
      });
    },
    brand: (item: FormData) => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/brand/csv/import`,
        data: item,
        headers: { "X-Requested-With": "XMLHttpRequest" }
      });
    },
    attribute: (item: FormData) => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/attribute/csv/import`,
        data: item,
        headers: { "X-Requested-With": "XMLHttpRequest" }
      });
    },
    product: (item: FormData) => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/product/csv/import`,
        data: item,
        headers: { "X-Requested-With": "XMLHttpRequest" }
      });
    },
    category: (item: FormData) => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_PIM + `/category/csv/import`,
        data: item,
        headers: { "X-Requested-With": "XMLHttpRequest" }
      });
    }
  },
  mapper: item => {
    return {
      id: Convert.toStringID(item._id),
      _id: Convert.toStringID(item._id),
      name: Convert.toString(item.title),
      title: Convert.toString(item.title),
      cursor: Convert.toString(item.cursor),
      status: Convert.toString(item.status),
      type: Convert.toEnum(JobType, item.type),
      info: JobItemInfoModel(item.info),
      csvFile: item.csvFile,
      updatedBy: "",
      createdBy: "",
      createdAt: "",
      updatedAt: ""
    };
  },
  entity: {
    getItem: response => {
      return getItem<JobsItem>(response, Jobs.mapper);
    },
    getList: response => {
      return getList<JobsItem>(response, Jobs.mapper);
    },
    getLink: item => {
      return `/pim/jobs/${getId(item._id)}/edit`;
    }
  }
};
