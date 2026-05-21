// NOTA cada interfaz para una peticion debe tener interfaz de salida y respuesta

import { ID } from "../../../../_metronic/helpers";

// Interfaz para items con cantidad (usado en SelectMultipleWithQuantity)
export interface IItemWithQuantity {
  id: number;
  amount: number;
}

// Enum para estados de proceso de ServiceSheet
export enum ServiceSheetProcessStatus {
  COTIZANDO = "COTIZANDO",
  ENVIADA = "ENVIADA",
  NEGOCIACION = "NEGOCIACIÓN",
  APROBADA = "APROBADA",
  PAGO_ADELANTO = "PAGO_ADELANTO",
  PRODUCCION = "PRODUCCIÓN",
  LISTO_ENTREGA = "LISTO_ENTREGA",
  CERRADA = "CERRADA",
  RECHAZADA = "RECHAZADA",
  EN_PROCESO = "EN_PROCESO",
  POR_RECOGER = "POR_RECOGER",
  FINALIZADO = "FINALIZADO",
}

// Interfaz principal de ServiceSheet (hoja de servicio)
export interface IModule {
  id?: number;
  client_id: number;
  store_id: number;
  tenant_id?: number; // opcional si backend lo inyecta por token
  delivery_date: string; // Formato: DD/MM/YYYY, ej: "14/11/2025" (requerido)
  // Opcionales
  service_ids?: string | null; // CSV: "1,2,3" - OPCIONAL
  product_ids?: string | null; // CSV: "10,11" - OPCIONAL
  extra?: string | null;
  extra_amount?: number | null;
  discount?: string | null; // Puede ser porcentaje (ej: "10%") o monto fijo (ej: "50.00")
  observations?: string | null;
  is_free_delivery?: boolean; // default: false
  technician_id?: number | null;
  status_process?: string | null; // Enum: COTIZANDO (default), ENVIADA, NEGOCIACIÓN, etc.
  // Auditoría
  status?: boolean;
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

// Item de lista para tabla
export interface IListItem {
  id: number;
  client_id: number;
  store_id: number;
  tenant_id?: number;
  delivery_date: string;
  service_ids?: string | null;
  product_ids?: string | null;
  extra?: string | null;
  extra_amount?: number | null;
  discount?: string | null;
  observations?: string | null;
  is_free_delivery?: boolean;
  technician_id?: number | null;
  status_process?: string | null;
  status?: boolean;
  is_deleted: boolean;
  created_date: Date;
  created_by?: number | null;
  updated_date?: Date | null;
  updated_by?: number | null;
  total_price?: number | null;
  // Campos de apoyo opcionales para UI
  client_name?: string;
  client_lastnames?: string;
  client_document_number?: string;
  client_phone?: string;
  store_name?: string;
  url_file?: string | null;
  vehicle_serial_code?: string;
  vehicle_id?: number;
}

// esta es la interfaz de la respuesta de la consulta de lista de items
export interface IListModuleQueryResponse {
  data: IListItem[];
  totalCount?: number;
  total?: number;
  page: number;
  pageSize: number;
}

// esta es la interfaz de la peticion de creacion de item
export interface ICreateModuleRequest {
  client_id: number; // Requerido
  store_id: number; // Requerido
  delivery_date: string; // Requerido - Formato: DD/MM/YYYY, ej: "14/11/2025"
  tenant_id?: number; // Opcional si backend lo inyecta desde token
  // Opcionales
  service_ids?: string | null; // CSV: "1,2,3" - OPCIONAL (IDs únicos, sin repetir)
  product_ids?: string | null; // CSV: "10,11" - OPCIONAL (IDs únicos, sin repetir)
  historical_prices?: string | null; // JSON string: "[{service_id, amount, price}]" - OPCIONAL
  historical_product_prices?: string | null; // JSON string: "[{product_id, amount, price}]" - OPCIONAL
  extra?: string | null;
  extra_amount?: number | null;
  discount?: string | null; // Puede ser porcentaje (ej: "10%") o monto fijo (ej: "50.00")
  observations?: string | null;
  is_free_delivery?: boolean; // default: false
  technician_id?: number | null;
  status_process?: string | null; // default: "COTIZANDO"
  // Campos para UI (no se envían al backend)
  // Soporta tanto arrays de strings como arrays de objetos con cantidad
  multiple_services?: string[] | IItemWithQuantity[];
  multiple_products?: string[] | IItemWithQuantity[];
  status?: boolean;
  total_price?: number | null;
  id?: number;
}

// esta es la interfaz de la respuesta de la peticion de creacion de item
export interface ICreateModuleResponse extends IModule {
  // La API devuelve el objeto creado con status 201
}

// esta es la interfaz de la peticion de actualizacion de item
export interface IUpdateModuleRequest {
  id: number; // Requerido
  // Todos los demás campos son opcionales (solo los que se quieren cambiar)
  client_id?: number;
  store_id?: number;
  tenant_id?: number;
  delivery_date?: string; // Formato: DD/MM/YYYY
  service_ids?: string | null; // CSV (IDs únicos, sin repetir)
  product_ids?: string | null; // CSV (IDs únicos, sin repetir)
  historical_prices?: string | null; // JSON string: "[{service_id, amount, price}]" - OPCIONAL
  historical_product_prices?: string | null; // JSON string: "[{product_id, amount, price}]" - OPCIONAL
  extra?: string | null;
  extra_amount?: number | null;
  discount?: string | null;
  observations?: string | null;
  is_free_delivery?: boolean;
  technician_id?: number | null;
  status_process?: string | null;
  status?: boolean;
  // Campos para UI (no se envían al backend)
  // Soporta tanto arrays de strings como arrays de objetos con cantidad
  multiple_services?: string[] | IItemWithQuantity[];
  multiple_products?: string[] | IItemWithQuantity[];
  total_price?: number | null;
}

// esta es la interfaz de la respuesta de la peticion de actualizacion de item
export interface IUpdateModuleResponse {
  // La API devuelve el objeto actualizado con status 200
  // Por compatibilidad mantenemos status: boolean
  status?: boolean;
}

// esta es la interfaz de la peticion de eliminacion de item (soft delete)
export interface IDeleteModuleRequest {
  ids: ID[];
}

// esta es la interfaz de la respuesta de la peticion de eliminacion de item
// La API devuelve: 200 { data: true }
export interface IDeleteModuleResponse {
  status: boolean; // true si data === true
}

// esta es la interfaz de la peticion de obtencion de item por id
export interface IGetModuleByIdRequest {
  id: ID;
}

// esta es la interfaz de la respuesta de la peticion de obtencion de item por id
export interface IGetModuleByIdResponse extends IModule {
  historical_prices?: string | null;
  historical_product_prices?: string | null;
  multiple_services?: string[] | IItemWithQuantity[];
  multiple_products?: string[] | IItemWithQuantity[];
}

// esta es la interfaz de la peticion de desactivacion de item por id
export interface IDisableByIdRequest {
  id: ID;
}

// esta es la interfaz de la respuesta de la peticion de desactivacion de item por id
export interface IDisableByIdResponse {
  status: boolean;
}

// // Valores iniciales para el formulario de creación
export const clientCreateInitValues: ICreateModuleRequest = {
  client_id: 0,
  store_id: 1,
  delivery_date: "", // Formato: DD/MM/YYYY
  tenant_id: undefined,
  // Campos opcionales
  service_ids: null,
  product_ids: null,
  extra: null,
  extra_amount: null,
  discount: null,
  observations: null,
  is_free_delivery: false,
  technician_id: null,
  status_process: ServiceSheetProcessStatus.COTIZANDO, // Se establece automáticamente en COTIZANDO al crear
  // Campos de UI (no se envían al backend)
  // total_price: null, // El backend lo calcula, no se envía
};

// Interfaz para Service Sheet con datos completos (usado en list-by-state)
export interface IServiceSheetByStateItem {
  id: number;
  client_id: number;
  service_ids?: string | null;
  extra?: string | null;
  extra_amount?: number | null;
  product_ids?: string | null;
  technician_id?: number | null;
  status_process?: string | null; // Estado del proceso: COTIZANDO, ENVIADA, etc.
  store_id: number;
  status?: boolean;
  created_date: string; // ISO date string
  client_name?: string;
  client_lastnames?: string;
  client_full_name?: string; // Nombre completo del cliente
  store_name?: string;
  total?: number; // Total calculado: (servicios + productos + extra_amount - descuento) * 1.18 (IGV 18%)
  historical_prices?: string | null; // Precios históricos de servicios almacenados (JSON string)
  historical_product_prices?: string | null; // Precios históricos de productos almacenados (JSON string)
  client_document_number?: string;
  client_phone?: string;
  vehicle_serial_code?: string;
  vehicle_id?: number;
  delivery_date?: string;
  url_file?: string | null;
  technician_observations?: string | null;
  observations?: string | null;
  observation_images?: string | unknown[] | null;
  observation_videos?: string | unknown[] | null;
}

// Interfaz para el grupo de hojas de servicio por estado
export interface IServiceSheetStateGroup {
  data: IServiceSheetByStateItem[];
  monto: number;
}

// Interfaz para la respuesta del endpoint list-by-state
// Nota: Cada estado siempre aparece en la respuesta, incluso si está vacío (data: [], monto: 0)
export interface IListByStateResponse {
  COTIZANDO: IServiceSheetStateGroup;
  ENVIADA: IServiceSheetStateGroup;
  NEGOCIACIÓN: IServiceSheetStateGroup;
  APROBADA: IServiceSheetStateGroup;
  PAGO_ADELANTO: IServiceSheetStateGroup;
  PRODUCCIÓN: IServiceSheetStateGroup;
  LISTO_ENTREGA: IServiceSheetStateGroup;
  CERRADA: IServiceSheetStateGroup;
  RECHAZADA: IServiceSheetStateGroup;
}

// Interfaz para los filtros del endpoint list-by-state
// Todos los parámetros son opcionales
// Si no se proporciona rango de fechas, usa el mes actual (primer día a último día)
export interface ISetObservedRequest {
  id: number;
  observation: string;
  images?: File[];
}

export interface ISetObservedResponse {
  status?: boolean;
  data?: unknown;
  message?: string;
}

export interface IListByStateFilters {
  startDate?: string; // YYYY-MM-DD - Si no se proporciona, usa primer día del mes actual
  endDate?: string; // YYYY-MM-DD - Si no se proporciona, usa último día del mes actual
  deliveryStartDate?: string; // YYYY-MM-DD - Filtrar por fecha de entrega inicio
  deliveryEndDate?: string; // YYYY-MM-DD - Filtrar por fecha de entrega fin
  storeId?: number;
  isActive?: boolean | string; // "true"/"false" o "1"/"0" o boolean
  clientId?: number;
}
