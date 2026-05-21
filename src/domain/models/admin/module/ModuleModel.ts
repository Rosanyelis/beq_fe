// NOTA cada interfaz para una peticion debe tener interfaz de salida y respuesta

import { ID } from "../../../../_metronic/helpers";

// aqui colocas la interfaz del item del modulo si es usuario seria name, role ...
export interface IModule {
  id?: number;
  name: string;
  description: string;
  createdAt: string;
  createdBy: string;
  lastModified: string;
  lastModifiedBy: string;
  isActive: boolean;
}

// esta es la interfaz de la peticion de consulta de lista de items
export interface IListModuleQueryRequest {
  query: string;
}

// seria la interfaz de los item que se muestran en la tabla
export interface IListItem {
  id: number;
  name: string;
  fullName: string;
  description: string;
  createdAt: string;
  status: boolean;
}

// esta es la interfaz de la respuesta de la consulta de lista de items
export interface IListModuleQueryResponse {
  data: IListItem[];
  totalCount: number;
  page: number;
  pageSize: number;
}

// esta es la interfaz de la peticion de creacion de item
export interface ICreateModuleRequest {
  name: string;
  description: string;
}

// esta es la interfaz de la respuesta de la peticion de creacion de item
export interface ICreateModuleResponse {
  id: number;
  name: string;
  description: string;
}

// esta es la interfaz de la peticion de actualizacion de item
export interface IUpdateModuleRequest {
  id: number;
  name?: string;
  description?: string;
}

// esta es la interfaz de la respuesta de la peticion de actualizacion de item
export interface IUpdateModuleResponse {
  status: boolean;
}

// esta es la interfaz de la peticion de eliminacion de item
export interface IDeleteModuleRequest {
  ids: ID[];
}

// esta es la interfaz de la respuesta de la peticion de eliminacion de item
export interface IDeleteModuleResponse {
  status: boolean;
}

// esta es la interfaz de la peticion de obtencion de item por id
export interface IGetModuleByIdRequest {
  id: ID;
}

// esta es la interfaz de la respuesta de la peticion de obtencion de item por id
export interface IGetModuleByIdResponse extends IModule {}

// esta es la interfaz de la peticion de desactivacion de item por id
export interface IDisableByIdRequest {
  id: ID;
}

// esta es la interfaz de la respuesta de la peticion de desactivacion de item por id
export interface IDisableByIdResponse {
  status: boolean;
}
