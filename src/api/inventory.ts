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

import { price, Price, ProductItem } from "./product";

export interface InventoryInterface extends Data {
  sellerId: string;
  inventoryId: string;
  inventoryType: string;
  qc: InventoryQCInterface;
  version: string;
  createdAt: string;
  updatedAt: string;
  agent: string;
  sources: InventorySourceInterface[];
}

export interface SourceInterface extends Data {
  sellerId: string;
  inventoryId: string;
  inventoryType: string;
  qc: InventoryQCInterface;
  version: string;
  createdAt: string;
  updatedAt: string;
  agent: string;
  sources: InventorySourceInterface[];
}

export const InventoryModel = function(
  item: InventoryInterface
): InventoryInterface {
  return {
    id: Convert.toStringID(item.id),
    _id: Convert.toStringID(item._id),
    name: Convert.toString(item.name),
    sellerId: Convert.toString(item.sellerId),
    inventoryId: Convert.toString(item.inventoryId),
    inventoryType: Convert.toString(item.inventoryType),
    qc: InventoryQCModel(item.qc),
    sources: Convert.toArrayObject<InventorySourceInterface>(
      InventorySourceModel,
      item.sources
    ),
    version: Convert.toString(item.version),
    createdAt: Convert.toString(item.createdAt),
    updatedAt: Convert.toString(item.updatedAt),
    agent: Convert.toString(item.agent)
  };
};

export interface InventorySourceInterface extends Data {
  inventoryId: string;
  stock: number;
  itemId: string;
  sellerId: string;
  sellerSku: string;
  price: Price;
  qc: InventoryQCInterface;
  status: string;
  createdAt: string;
  updatedAt: string;
}
export const InventorySourceModel = function(
  item: InventorySourceInterface
): InventorySourceInterface {
  return {
    id: Convert.toStringID(item.id),
    _id: Convert.toStringID(item._id),
    name: Convert.toString(item.name),
    inventoryId: Convert.toString(item.inventoryId),
    stock: Convert.toNumber(item.stock),
    itemId: Convert.toString(item.itemId),
    sellerId: Convert.toString(item.sellerId),
    sellerSku: Convert.toString(item.sellerSku),
    price: price(item.price),
    qc: InventoryQCModel(item.qc),
    status: Convert.toString(item.status),
    createdAt: Convert.toString(item.createdAt),
    updatedAt: Convert.toString(item.updatedAt)
  };
};

export enum InventoryQCStatusEnum {
  draft = "draft",
  pending = "pending",
  rejected = "rejected",
  approved = "approved"
}

export interface InventoryQCInterface {
  lastVersion: string;
  status: InventoryQCStatusEnum;
  lastReason: string;
  agentId: string;
  createdAt: string;
  updatedAt: string;
}
export const InventoryQCModel = function(
  item: InventoryQCInterface
): InventoryQCInterface {
  return {
    lastVersion: Convert.toString(item.lastVersion),
    status: Convert.toEnum(InventoryQCStatusEnum, item.status),
    lastReason: Convert.toString(item.lastReason),
    agentId: Convert.toString(item.agentId),
    createdAt: Convert.toString(item.createdAt),
    updatedAt: Convert.toString(item.updatedAt)
  };
};

export interface InventoryRequestInterface
  extends ItemRequest<InventoryInterface> {
  // addMedia: MapIdToItemType<InventoryInterface>;
  // setDefaultMedia: MapIdToItemType<InventoryInterface>;
  // addVariation: MapItemToItemType<InventoryInterface, LegacyProductVariationInterface>;
  // editVariation: MapItemToItemType<InventoryInterface, LegacyProductVariationInterface>;
  // deleteVariation: MapIdToItemType<InventoryInterface>;
}

export interface InventoryManagerInterface
  extends ItemManager<InventoryInterface> {
  request: InventoryRequestInterface;
}

export const Inventory: InventoryManagerInterface = {
  request: {
    list: ({ page, perPage }) => {
      return instance.request({
        method: "GET",
        url:
          process.env.REACT_APP_API_Inventory +
          `/source/list?page=${page}&perPage=${perPage}`
      });
    },
    get: id => {
      return instance.request({
        method: "GET",
        // url: process.env.REACT_APP_API_PIM+`/inventory/${getId(id)}/get`,
        url: process.env.REACT_APP_API_Inventory + `/${id}/get`
      });
    },
    getById: id => {
      return instance.request({
        method: "GET",
        // url: process.env.REACT_APP_API_PIM+`/inventory/${getId(id)}/get`,
        url: process.env.REACT_APP_API_Inventory + `/${id}/get`
      });
    },
    create: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_Inventory + `/add`,
        data: Inventory.mapper(item)
      });
    },
    update: item => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_Inventory + `/${item.inventoryId}/edit`,
        data: Inventory.mapper(item)
      });
    },
    delete: id => {
      return instance.request({
        method: "POST",
        url: process.env.REACT_APP_API_Inventory + `/${getId(id)}/delete`
      });
    }
  },
  mapper: InventoryModel,
  entity: {
    getItem: response => {
      return getItem<InventoryInterface>(response, Inventory.mapper);
    },
    getList: response => {
      return getList<InventoryInterface>(response, Inventory.mapper);
    },
    getLink: item => {
      return `/pim/inventory/${getId(item._id)}/edit`;
    }
  }
};
