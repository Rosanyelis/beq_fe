// NOTA cada interfaz para una peticion debe tener interfaz de salida y respuesta

import { ID } from "../../../../_metronic/helpers";

// Interfaz principal de fondo
export interface IModule {
  id?: number;
  name: string;
  description?: string;
  initial_amount?: number;
  current_amount?: number;
  tenant_id?: number;
  is_deleted?: boolean;
  created_date?: Date;
  created_by?: number | null;
  updated_date?: Date | null;
  updated_by?: number | null;
}

// Interfaz de la peticion de consulta de lista de fondos
export interface IListModuleQueryRequest {
  query: string; // Query string con parámetros: page, pageSize, search
}

// Interfaz de los items que se muestran en la tabla
export interface IListItem extends IModule {
  id: number;
}

// Interfaz de la respuesta de la consulta de lista de fondos
export interface IListModuleQueryResponse {
  data: IListItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  totalCount?: number;
}

// Interfaz de la peticion de creacion de fondo
export interface ICreateModuleRequest {
  name: string;
  description?: string;
  initial_amount?: number;
}

// Interfaz de la respuesta de la peticion de creacion de fondo
export interface ICreateModuleResponse extends IModule {}

// Interfaz de la peticion de actualizacion de fondo
export interface IUpdateModuleRequest extends IModule {}

// Interfaz de la respuesta de la peticion de actualizacion de fondo
export interface IUpdateModuleResponse extends IModule {}

// Interfaz de la peticion de eliminacion de fondo
export interface IDeleteModuleRequest {
  ids: ID[];
}

// Interfaz de la respuesta de la peticion de eliminacion de fondo
export interface IDeleteModuleResponse {
  status: boolean;
}

// Interfaz de la peticion de obtencion de fondo por id
export interface IGetModuleByIdRequest {
  id: ID;
}

// Interfaz de la respuesta de la peticion de obtencion de fondo por id
export interface IGetModuleByIdResponse extends IModule {}

// Interfaz de la peticion de desactivacion de fondo por id
export interface IDisableByIdRequest {
  id: ID;
}

// Interfaz de la respuesta de la peticion de desactivacion de fondo por id
export interface IDisableByIdResponse {
  status: boolean;
}

// Interfaz de la respuesta del total de fondos
export interface IGetTotalFundsResponse {
  total_funds: number;
}

// Valores iniciales para el formulario de creación
export const fundCreateInitValues: ICreateModuleRequest = {
  name: "",
  description: "",
  initial_amount: 0,
};

