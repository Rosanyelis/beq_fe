// NOTA cada interfaz para una peticion debe tener interfaz de salida y respuesta

import { ID } from "../../../../_metronic/helpers";

// Enums
export enum TransactionType {
  INGRESO = "INGRESO",
  EGRESO = "EGRESO",
  PRESTAMO = "PRESTAMO",
  PAGO_PRESTAMO = "PAGO_PRESTAMO",
}

export enum TransactionCategory {
  VENTAS = "VENTAS",
  COMPRAS = "COMPRAS",
  SERVICIOS = "SERVICIOS",
  SALARIOS = "SALARIOS",
  ALQUILER = "ALQUILER",
  UTILIDADES = "UTILIDADES",
  IMPUESTOS = "IMPUESTOS",
  OTROS = "OTROS",
}

export enum RelatedType {
  SUPPLIER = "SUPPLIER",
  MEMBER = "MEMBER",
  CLIENT = "CLIENT",
  OTHER = "OTHER",
}

// Interfaz principal de transacción
export interface IModule {
  id?: number;
  type: TransactionType;
  category: TransactionCategory;
  amount: number;
  date: string; // ISO 8601
  description?: string;
  reference?: string;
  payment_method?: string;
  related_id?: number;
  related_type?: RelatedType;
  tenant_id?: number;
  is_deleted?: boolean;
  created_date?: Date;
  created_by?: number | null;
  updated_date?: Date | null;
  updated_by?: number | null;
}

// Interfaz de la peticion de consulta de lista de transacciones
export interface IListModuleQueryRequest {
  query: string; // Query string con parámetros: page, pageSize, type, category, startDate, endDate, etc.
}

// Interfaz de los items que se muestran en la tabla
export interface IListItem extends IModule {
  id: number;
}

// Interfaz de la respuesta de la consulta de lista de transacciones
export interface IListModuleQueryResponse {
  data: IListItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  totalCount?: number;
}

// Interfaz de la peticion de creacion de transacción
export interface ICreateModuleRequest {
  type: TransactionType;
  category: TransactionCategory;
  amount: number;
  date: string;
  description?: string;
  reference?: string;
  payment_method?: string;
  related_id?: number;
  related_type?: RelatedType;
}

// Interfaz de la respuesta de la peticion de creacion de transacción
export interface ICreateModuleResponse extends IModule {}

// Interfaz de la peticion de actualizacion de transacción
export interface IUpdateModuleRequest extends IModule {}

// Interfaz de la respuesta de la peticion de actualizacion de transacción
export interface IUpdateModuleResponse extends IModule {}

// Interfaz de la peticion de eliminacion de transacción
export interface IDeleteModuleRequest {
  ids: ID[];
}

// Interfaz de la respuesta de la peticion de eliminacion de transacción
export interface IDeleteModuleResponse {
  status: boolean;
}

// Interfaz de la peticion de obtencion de transacción por id
export interface IGetModuleByIdRequest {
  id: ID;
}

// Interfaz de la respuesta de la peticion de obtencion de transacción por id
export interface IGetModuleByIdResponse extends IModule {}

// Interfaz de la peticion de desactivacion de transacción por id
export interface IDisableByIdRequest {
  id: ID;
}

// Interfaz de la respuesta de la peticion de desactivacion de transacción por id
export interface IDisableByIdResponse {
  status: boolean;
}

// Interfaz de la peticion de obtención de balance financiero
export interface IGetBalanceRequest {
  startDate?: string;
  endDate?: string;
}

// Interfaz de la respuesta de balance financiero
export interface IGetBalanceResponse {
  total_ingresos: number;
  total_egresos: number;
  balance: number;
}

// Valores iniciales para el formulario de creación
export const transactionCreateInitValues: ICreateModuleRequest = {
  type: TransactionType.INGRESO,
  category: TransactionCategory.VENTAS,
  amount: 0,
  date: new Date().toISOString(),
  description: "",
  reference: "",
  payment_method: "",
  related_id: undefined,
  related_type: undefined,
};

