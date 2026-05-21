// NOTA cada interfaz para una peticion debe tener interfaz de salida y respuesta

import { ID } from "../../../../_metronic/helpers";

// Interfaz principal del servicio
export interface IModule {
  id?: number;
  name: string;                    // Nombre del servicio (requerido, único)
  description: string;             // Descripción del servicio (requerido)
  price: number;                   // Precio del servicio (requerido, positivo)
  duration_minutes?: number;       // Duración en minutos (opcional, entero positivo)
  category: string;                // Categoría del servicio (requerido)
  status: number;              // Estado activo del servicio (requerido)
  multiple_products: string[] ; // Productos múltiples (opcional, array de strings)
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
  name: string;
  description: string;
  price: number;
  duration_minutes?: number;
  category: string;
  status: number;
  is_deleted: boolean;
  created_date: Date;
  created_by?: number | null;
  updated_date?: Date | null;
  updated_by?: number | null;
  category_name?: string;
  status_name?: string;
  formatted_price?: string;
  total_price?: number;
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
  price: number | null;
  duration_minutes?: number;
  category: string;
  status: number;
  multiple_products: string[];
}
export interface ICreateModuleRequestMultipleProducts {
  name: string;
  description: string;
  price: number | null;
  duration_minutes?: number;
  category: string;
  status: number;
  multiple_products: string;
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

// Interfaz para obtener cuenta del servicio autenticado
export interface IGetServiceAccountRequest {
  // No necesita parámetros, usa el token de autenticación
}

export interface IGetServiceAccountResponse extends IModule {}

// Valores iniciales para el formulario de creación
export const serviceCreateInitValues: ICreateModuleRequest = {
  name: "",
  description: "",
  price: null,
  duration_minutes: undefined,
  category: "",
  status: 1,
  multiple_products: [],
};
