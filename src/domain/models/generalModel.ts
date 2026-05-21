import { ID } from "../../_metronic/helpers";

export interface IFilterResponse {
  name: string;
  value: number | string;
}

export interface IFilterState {
  name: string;
  value: ID;
}

export interface ISupplierResponse {
  id: number;
  fullName: string;
  fullDNI: string;
}
export interface IStoreResponse {
  name: string;
  prefix_id: number | string;
}
export interface IWarehouseResponse {
  name: string;
  id: number | string;
}