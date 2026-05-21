import { Dispatch, SetStateAction } from "react";

export type ID = undefined | null | number | string;

export type PaginationState = {
  page: number;
  pageSize: number;
  links?: Array<{
    label: string;
    active: boolean;
    url: string | null;
    page: number | null;
  }>;
  items_per_page?: number;
  totalCount?: number;
};

export type SortState = {
  sort?: string;
  order?: "asc" | "desc";
};
// paso 1 para agregar filtros #0001 
// paso 2 debe agregarlos tambien en la siguente ruta.
// src\_metronic\helpers\crud-helper\helpers.tsx

export type FilterState = {
  filter?: {
    id?:ID,
    name?:string,
    startDate?:string,
    endDate?:string,
    userId?:string,
    statusId?:string,
    isActive?:boolean | null,
    role?:string,
    roleId?:string | number | null,
    last_login?:string,
    brandId?:string | number | null,
    equipmentTypeId?:string | number | null,
    clientId?:string | number | null,
    modelId?:string | number | null,
    categoryId?:string | number | null,
    supplierId?:string | number | null,
    storeId?:string | number | null,
    warehouseId?:string | number | null,
    inventarioTipoOrigenId?:string | number | null,
    inventarioTipoDocumentoId?:string | number | null,
    inventarioDocumentoId?:string | number | null,
    onlyLast?:boolean | null,
    totalGlobal?:boolean | null,
    table_name?:string | null,
    vehicle_id?:string | number | null,
    statusProcess?:string | null,
    deliveryStartDate?:string | null,
    deliveryEndDate?:string | null,
  };
};

export type SearchState = {
  searchTerm?: string;
};

export type Response<T> = {
  data: T;
  totalCount?: number;
  total?: number;
  page: number;
  pageSize: number;
  payload?: {
    pagination?: {
      total: number;
      page: number;
      items_per_page: number;
    };
  };
};

export type QueryState = PaginationState &
  SortState &
  FilterState &
  SearchState & { search: string; [key: string]: unknown };

export type QueryRequestContextProps = {
  state: QueryState;
  updateState: (updates: Partial<QueryState>) => void;
};

export const initialQueryState: QueryState = {
  page: 1,
  pageSize: 10,
  search: "",
};

export const initialQueryRequest: QueryRequestContextProps = {
  state: initialQueryState,
  updateState: () => {},
};

export type QueryResponseContextProps<T> = {
  response?: Response<Array<T>> | undefined;
  refetch: () => void;
  isLoading: boolean;
  query: string;
};

export const initialQueryResponse = {
  refetch: () => {},
  isLoading: false,
  query: "",
};

export type ListViewContextProps = {
  selected: Array<ID>;
  onSelect: (selectedId: ID) => void;
  onSelectAll: () => void;
  clearSelected: () => void;
  itemIdForUpdate?: ID;
  setItemIdForUpdate: Dispatch<SetStateAction<ID>>;
  isAllSelected: boolean;
  disabled: boolean;

  selectedClientId?: string;
  setSelectedClientId?: React.Dispatch<React.SetStateAction<string>>;
};

export const initialListView: ListViewContextProps = {
  selected: [],
  onSelect: () => {},
  onSelectAll: () => {},
  clearSelected: () => {},
  setItemIdForUpdate: () => {},
  isAllSelected: false,
  disabled: false,
  selectedClientId: "",
  setSelectedClientId: () => {},
};
