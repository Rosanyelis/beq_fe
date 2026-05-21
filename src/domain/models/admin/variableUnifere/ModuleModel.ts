// NOTA cada interfaz para una peticion debe tener interfaz de salida y respuesta

import { ID } from "../../../../_metronic/helpers";

// Interfaz principal de variableUnifere
export interface IModule {
  id?: number;
  name: string;                     // Nombre del registro (requerido, 2-255 caracteres)
  description?: string;             // Descripción del registro (opcional, max 1000 caracteres)
  prefix_id?: number;               // ID de prefijo (opcional, >= 0)
  ref1?: string;                    // Referencia 1 (opcional, max 255 caracteres)
  ref2?: string;                    // Referencia 2 (opcional, max 255 caracteres)
  table_name?: string;              // Nombre de la tabla (type_category_service, type_category_product, type_brand, type_model)
  // Campos de auditoría (manejados automáticamente por el backend)
  tenant_id?: number;
  status?: boolean;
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
  name: string;
  description?: string;
  prefix_id?: number;
  ref1?: string;
  ref2?: string;
  table_name?: string;
  tenant_id?: number;
  status?: boolean;
  is_deleted?: boolean;
  created_date?: Date;
  created_by?: number | null;
  updated_date?: Date | null;
  updated_by?: number | null;
}

// esta es la interfaz de la respuesta de la consulta de lista de items
export interface IListModuleQueryResponse {
  data: IListItem[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages?: number;
}

// esta es la interfaz de la peticion de creacion de item
export interface ICreateModuleRequest {
  table_name: string;              // REQUERIDO: nombre de la tabla
  name: string;                     // REQUERIDO: nombre del registro (2-255 caracteres)
  description?: string;             // OPCIONAL: descripción (max 1000 caracteres)
  prefix_id?: number;               // OPCIONAL: ID de prefijo (>= 0)
  ref1?: string;                    // OPCIONAL: referencia 1 (max 255 caracteres)
  ref2?: string;                    // OPCIONAL: referencia 2 (max 255 caracteres)
}

// esta es la interfaz de la respuesta de la peticion de creacion de item
export interface ICreateModuleResponse {
  success: boolean;
  data: IModule;
  code: number;
  message: string;
}

// esta es la interfaz de la peticion de actualizacion de item
export interface IUpdateModuleRequest {
  id: number;
  table_name: string;               // REQUERIDO: nombre de la tabla
  name?: string;                    // OPCIONAL: nombre del registro
  description?: string;             // OPCIONAL: descripción
  prefix_id?: number;               // OPCIONAL: ID de prefijo
  ref1?: string;                    // OPCIONAL: referencia 1
  ref2?: string;                    // OPCIONAL: referencia 2
}

// esta es la interfaz de la respuesta de la peticion de actualizacion de item
export interface IUpdateModuleResponse {
  success: boolean;
  data: IModule;
  code: number;
  message: string;
}

// esta es la interfaz de la peticion de eliminacion de item
export interface IDeleteModuleRequest {
  ids: ID[];
  tableName: string ;
}

// esta es la interfaz de la respuesta de la peticion de eliminacion de item
export interface IDeleteModuleResponse {
  status: boolean;
}

// esta es la interfaz de la peticion de obtencion de item por id
export interface IGetModuleByIdRequest {
  id: ID;
  table_name: string;               // REQUERIDO: nombre de la tabla
}

// esta es la interfaz de la respuesta de la peticion de obtencion de item por id
export interface IGetModuleByIdResponse {
  success: boolean;
  data: IModule;
  code: number;
  message: string;
}

// esta es la interfaz de la peticion de desactivacion de item por id (toggle status)
export interface IDisableByIdRequest {
  id: ID;
  table_name: string;               // REQUERIDO: nombre de la tabla
}

// esta es la interfaz de la respuesta de la peticion de desactivacion de item por id
export interface IDisableByIdResponse {
  success: boolean;
  data: {
    status: boolean;
  };
  code: number;
  message: string;
}

// Valores iniciales para el formulario de creación
export const variableUnifereCreateInitValues: ICreateModuleRequest = {
  table_name: "",
  name: "",
  description: "",
  prefix_id: undefined,
  ref1: "",
  ref2: "",
};

// Opciones de tablas disponibles (debe coincidir con TableToggle)
export  const TABLE_OPTIONS = [
  { value: "admin_type_category_service", name: "Categoría de Servicio" },
  { value: "admin_type_category_product", name: "Categoría de Producto" },
  { value: "admin_type_brand", name: "Marca" },
  { value: "admin_type_model", name: "Modelo" },
  { value: "admin_type_color", name: "Color" },
  { value: "admin_type_material", name: "Material" },
  { value: "admin_type_customization_type", name: "Tipo de Personalización" },
  { value: "admin_question", name: "Preguntas" },
  { value: "admin_quick_messages", name: "Respuestas" },
];
