import { IdObject } from './Item';
export namespace Page {
  export namespace List {
    export interface Page {
      page: number;
      perPage: number;
      filters?: Filter[];
    }

    export interface Filter {
      key: string;
      value: string;
    }
  }

  export namespace Item {
    export interface Page<T> {
      id: IdObject;
      filters?: Filter<T>[];
    }

    export interface Filter<T> {
      key: string;
      value: string;
    }
  }

  export namespace Create {
    export interface Page<T> {}
  }
}
