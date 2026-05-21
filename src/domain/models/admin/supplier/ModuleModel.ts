// NOTA: cada interfaz para una petición debe tener interfaz de salida y respuesta

import { ID } from "../../../../_metronic/helpers";

// Interfaz principal del proveedor
export interface IModule {
  id?: number;
  name?: string;                    // Nombre del proveedor (opcional)
  lastnames?: string;               // Apellidos del proveedor (opcional)
  document_type: number;            // Tipo de documento (requerido)
  document_number: string;          // Número de documento (requerido, único)
  phone?: string;                   // Teléfono (opcional, 6-15 dígitos)
  email?: string;                   // Email (opcional, único)
  address?: string;                 // Dirección principal (opcional, máx. 500 caracteres)
  district_ids?: number[];         // Array de IDs de distritos (opcional)
  product_ids?: number[];          // Array de IDs de productos (opcional)
  is_credit?: boolean;              // Si ofrece crédito (opcional, default: false)
  dispatch_time?: string;          // Tiempo de atención (opcional, máx. 50 caracteres)
  status?: boolean;                 // Estado activo/inactivo (opcional, default: true)
  tenant_id?: number;              // ID del tenant (automático)
  // Campos de auditoría (manejados automáticamente por el backend)
  is_deleted: boolean;
  created_date: Date;
  created_by?: number | null;
  updated_date?: Date | null;
  updated_by?: number | null;
}

// Interfaz de la petición de consulta de lista de items
export interface IListModuleQueryRequest {
  query: string;
}

// Interfaz de los items que se muestran en la tabla
export interface IListItem {
  id: number;
  name?: string;
  lastnames?: string;
  document_type: number;
  document_number: string;
  phone?: string;
  email?: string;
  address?: string;
  district_ids?: number[];
  product_ids?: number[];
  is_credit?: boolean;
  dispatch_time?: string;
  is_deleted: boolean;
  created_date: Date;
  created_by?: number | null;
  updated_date?: Date | null;
  updated_by?: number | null;
  document_type_name?: string;
  fullName?: string;
  status_name?: string;
  status?: boolean;
}

// Interfaz de la respuesta de la consulta de lista de items
export interface IListModuleQueryResponse {
  data: IListItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  totalCount?: number; // Mantener compatibilidad con código existente
}

// Interfaz de la petición de creación de item
export interface ICreateModuleRequest {
  name?: string;
  lastnames?: string;
  document_type: number;
  document_number: string;
  phone?: string;
  email?: string;
  address?: string;
  district_ids?: number[];
  product_ids?: number[];
  is_credit?: boolean;
  dispatch_time?: string;
  status?: boolean;
}

// Interfaz de la respuesta de creación de item
export interface ICreateModuleResponse extends IModule {}

// Interfaz de la petición de actualización de item
export interface IUpdateModuleRequest extends IModule {}

// Interfaz de la respuesta de actualización de item
export interface IUpdateModuleResponse {
  status: boolean;
}

// Interfaz de la petición de eliminación de items
export interface IDeleteModuleRequest {
  ids: ID[];
}

// Interfaz de la respuesta de eliminación de items
export interface IDeleteModuleResponse {
  status: boolean;
}

// Interfaz de la petición para obtener item por id
export interface IGetModuleByIdRequest {
  id: ID;
}

// Interfaz de la respuesta para obtener item por id
export interface IGetModuleByIdResponse extends IModule {}

// Interfaz de la petición de desactivación por id
export interface IDisableModuleByIdRequest {
  id: ID;
}

// Interfaz de la respuesta de desactivación por id
export interface IDisableModuleByIdResponse {
  status: boolean;
}

// Interfaz para proveedores activos (dropdown)
export interface IActiveSupplier {
  id: number;
  fullName: string;
  fullDocument: string;
  status: boolean;
}

// Valores iniciales para el formulario de creación
export const supplierCreateInitValues: ICreateModuleRequest = {
  name: "",
  lastnames: "",
  document_type: 0,
  document_number: "",
  phone: "",
  email: "",
  address: "",
  district_ids: [],
  product_ids: [],
  is_credit: false,
  dispatch_time: "",
  status: true,
};