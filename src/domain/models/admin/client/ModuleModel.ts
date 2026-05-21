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
  status?: boolean;                 // Estado activo/inactivo (default: true)
  tenant_id?: number;               // ID del tenant (se obtiene del token)
  is_vip?: boolean;                 // Indica si es cliente VIP (default: false)
  is_lead?: boolean;                // Indica si es un lead (default: false)
  is_third_party?: boolean;         // Indica si es tercero (default: false)
  sector_id?: number | null;        // ID del sector al que pertenece (referencia a admin_type_sector)
  source_id?: number | null;        // ID de la fuente de origen
  // Campos de auditoría (manejados automáticamente por el backend)
  is_deleted?: boolean;
  created_date?: Date;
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
  status?: boolean;
  is_vip?: boolean;
  is_lead?: boolean;
  is_third_party?: boolean;
  sector_id?: number | null;
  source_id?: number | null;
  sector_name?: string;
  source_name?: string;
  is_deleted?: boolean;
  created_date?: Date;
  created_by?: number | null;
  updated_date?: Date | null;
  updated_by?: number | null;
  document_type_name?: string;
  fullName?: string;
  status_name?: string;
}

// esta es la interfaz de la respuesta de la consulta de lista de items
export interface IListModuleQueryResponse {
  data: IListItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  totalCount?: number; // Compatibilidad con código existente
}

// esta es la interfaz de la peticion de creacion de item
export interface ICreateModuleRequest {
  name?: string;
  lastnames?: string;
  document_type: number;
  document_number: string;
  phone?: string;
  email?: string;
  status?: boolean;
  is_vip?: boolean;
  is_lead?: boolean;
  is_third_party?: boolean;
  sector_id?: number | null;
  source_id?: number | null;
}

// esta es la interfaz de la respuesta de la peticion de creacion de item
export interface ICreateModuleResponse extends IModule {}

// esta es la interfaz de la peticion de actualizacion de item
export interface IUpdateModuleRequest extends IModule {}

// esta es la interfaz de la respuesta de la peticion de actualizacion de item
export interface IUpdateModuleResponse extends IModule {}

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

// Interfaz para toggle VIP
export interface IToggleVipResponse {
  is_vip: boolean;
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
  status: true,
  is_vip: false,
  is_lead: false,
  is_third_party: false,
  sector_id: null,
  source_id: null,
};
