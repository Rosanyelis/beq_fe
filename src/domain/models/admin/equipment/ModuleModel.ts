import { ID } from "../../../../_metronic/helpers";

// Interfaz principal del equipo
export interface IModule {
  id?: number;
  equipment_type_id: number;
  brand_id: number;
  client_id: number;
  serial_code: string;
  status?: boolean;
  model_id: number;

  // Auditoría
  is_deleted?: boolean;
  created_by?: number | null;
  created_date?: Date | string;
  updated_date?: Date | string | null;
  updated_by?: number | null;
}

// Petición de lista (query serializada)
export interface IListModuleQueryRequest {
  query: string;
}

// Item que se muestra en la tabla
export interface IListItem {
  id: number;
  equipment_type_id: number;
  brand_id: number;
  serial_code: string;
  status: boolean;
  equipment_name: string;
  brand_name: string;
  code_client_equipment: string;
  model_name: string;
  model_id: number;

  client_id: number;
  client_name: string;
  client_lastnames: string;
  client_document_number: string;
  client_document_type_name: string;


  is_deleted?: boolean;
  created_date?: Date | string;
  created_by?: number | null;
  updated_date?: Date | string | null;
  updated_by?: number | null;
}

// Respuesta paginada normalizada para el front
export interface IListModuleQueryResponse {
  data: IListItem[];
  totalCount: number;
  page: number;
  pageSize: number;
}

// Creación
export interface ICreateModuleRequest {
  equipment_type_id: number;
  brand_id: number;
  client_id: number;
  serial_code: string;
  status?: boolean;
  model_id?: number;
}

// La API retorna { data: number, code, message }
export interface ICreateModuleResponse {
  data: number;
  code: number;
  message: string;
}

// Actualización
export interface IUpdateModuleRequest {
  id: ID;
  equipment_type_id?: number;
  brand_id?: number;
  client_id?: number;
  serial_code?: string;
  status?: boolean;
  model_id?: number;
}

// La API retorna { code: 200, message: string }
export interface IUpdateModuleResponse {
  code: number;
  message: string;
}

// Eliminación/Deshabilitación por lote
export interface IDeleteModuleRequest {
  ids: ID[];
}

export interface IDeleteModuleResponse {
  code: number;
  message: string;
}

// Obtener por ID (normalizado: devolvemos el objeto directamente)
export interface IGetModuleByIdRequest {
  id: ID;
}

export interface IGetModuleByIdResponse extends IModule {}

// Deshabilitar por ID (normalizamos a status boolean)
export interface IDisableByIdRequest {
  id: ID;
}

export interface IDisableByIdResponse {
  status: boolean;
}

// Valores iniciales (opcional para formularios)
export const equipmentCreateInitValues: ICreateModuleRequest = {
  equipment_type_id: 0,
  brand_id: 0,
  client_id: 0,
  serial_code: "",
  status: true,
  model_id: 0,
};


