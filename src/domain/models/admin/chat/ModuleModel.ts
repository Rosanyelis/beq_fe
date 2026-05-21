// NOTA cada interfaz para una peticion debe tener interfaz de salida y respuesta

import { ID } from "../../../../_metronic/helpers";

// Interfaz principal del cliente
export interface IModule {
  id?: number;
  name?: string;                    // Nombre del cliente (opcional)
  lastnames?: string;               // Apellidos del cliente (opcional)
  document_type: number;            // Tipo de documento (requerido)
  document_number: string;          // Número de documento (requerido, único)
  phone?: string;                   // Teléfono (opcional)
  email?: string;                   // Email (opcional, único)
  status?: number;
  is_vip?: boolean;
  // Campos de auditoría (manejados automáticamente por el backend)
  is_deleted: boolean;
  created_date: Date;
  created_by?: number | null;
  updated_date?: Date | null;
  updated_by?: number | null;
}

// esta es la interfaz de la peticion de consulta de lista de items
export interface IListModuleQueryRequest {
  query: string;
}

// seria la interfaz de los item que se muestran en la tabla
export interface IListItem {
  id: number;
  name?: string;
  lastnames?: string;
  document_type: number;
  document_number: string;
  phone?: string;
  email?: string;
  is_vip?: boolean;
  is_deleted: boolean;
  created_date: Date;
  created_by?: number | null;
  updated_date?: Date | null;
  updated_by?: number | null;
  document_type_name?: string;
  fullName?: string;
  status_name?: string;
  status?: number;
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
  name?: string;
  lastnames?: string;
  document_type: number;
  document_number: string;
  phone?: string;
  email?: string;
  status?: number;
  is_vip?: boolean;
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

// Interfaz para obtener cuenta del cliente autenticado
export interface IGetClientAccountRequest {
  // No necesita parámetros, usa el token de autenticación
}

export interface IGetClientAccountResponse extends IModule {}

// Valores iniciales para el formulario de creación
export const clientCreateInitValues: ICreateModuleRequest = {
  name: "",
  lastnames: "",
  document_type: 0,
  document_number: "",
  phone: "",
  email: "",
  status: 1,
  is_vip: false,
};
