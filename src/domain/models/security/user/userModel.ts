// NOTA cada interfaz para una peticion debe tener interfaz de salida y respuesta

import { ID } from "../../../../_metronic/helpers";

// aqui colocas la interfaz del item del modulo si es usuario seria name, role ...
export interface IModule {
  id?: number;
  name: string;
  paternal_lastname: string;
  maternal_lastname?: string;
  document_type?: number;
  document_number?: string;
  date_of_birth?: string;
  phone_number?: string;
  direction?: string;
  email: string;
  status: number;
  gender?: number;
  roleIds?: number;
}

// esta es la interfaz de la peticion de consulta de lista de items
export interface IListModuleQueryRequest {
  query: string;
}

// seria la interfaz de los item que se muestran en la tabla
export interface IListItem {
  id: number;
  name: string;
  paternal_lastname: string;
  maternal_lastname?: string;
  document_type?: number;
  document_number?: string;
  date_of_birth?: string;
  phone_number?: string;
  direction?: string;
  email: string;
  status: number;
  gender?: number;
  roleIds?: number;
  document_type_name?: string;
  gender_name?: string;
  status_name?: string;
  role_name?: string;
  fullName?: string;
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
  paternal_lastname?: string;
  maternal_lastname: string;
  document_type: number;
  document_number: string;
  date_of_birth: string;
  phone_number: string;
  direction: string;
  email: string;
  status: number;
  roleIds: number;
  gender: number;
}

// esta es la interfaz de la respuesta de la peticion de creacion de item
export interface ICreateModuleResponse extends IModule {}

// esta es la interfaz de la peticion de actualizacion de item
export interface IUpdateModuleRequest extends IModule {}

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

export const userCreateInitValues: ICreateModuleRequest = {
  name: "",
  paternal_lastname: "",
  maternal_lastname: "",
  document_type: 0,
  document_number: "",
  date_of_birth: "",
  phone_number: "",
  direction: "",
  email: "",
  status: 1,
  roleIds: 0,
  gender: 0,
};