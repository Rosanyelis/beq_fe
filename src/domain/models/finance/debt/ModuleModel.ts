// NOTA cada interfaz para una peticion debe tener interfaz de salida y respuesta

import { ID } from "../../../../_metronic/helpers";

// Enums
export enum DebtType {
  PROVEEDOR = "PROVEEDOR",
  MIEMBRO_EMPRESA = "MIEMBRO_EMPRESA",
  CLIENTE = "CLIENTE",
  OTRO = "OTRO",
}

export enum DebtStatus {
  PENDIENTE = "PENDIENTE",
  PARCIAL = "PARCIAL",
  PAGADA = "PAGADA",
  CANCELADA = "CANCELADA",
}

export enum RelatedType {
  SUPPLIER = "SUPPLIER",
  MEMBER = "MEMBER",
  CLIENT = "CLIENT",
  OTHER = "OTHER",
}

// Interfaz principal de deuda
export interface IModule {
  id?: number;
  type: DebtType;
  status?: DebtStatus;
  total_amount: number;
  paid_amount?: number;
  remaining_amount?: number;
  description?: string;
  related_id?: number;
  related_type?: RelatedType;
  due_date?: string; // ISO 8601
  payment_date?: string | null; // ISO 8601
  reference?: string;
  tenant_id?: number;
  is_deleted?: boolean;
  created_date?: Date;
  created_by?: number | null;
  updated_date?: Date | null;
  updated_by?: number | null;
}

// Interfaz de la peticion de consulta de lista de deudas
export interface IListModuleQueryRequest {
  query: string; // Query string con parámetros: page, pageSize, type, status, startDate, endDate, etc.
}

// Interfaz de los items que se muestran en la tabla
export interface IListItem extends IModule {
  id: number;
}

// Interfaz de la respuesta de la consulta de lista de deudas
export interface IListModuleQueryResponse {
  data: IListItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  totalCount?: number;
}

// Interfaz de la peticion de creacion de deuda
export interface ICreateModuleRequest {
  type: DebtType;
  total_amount: number;
  paid_amount?: number;
  description?: string;
  related_id?: number;
  related_type?: RelatedType;
  due_date?: string;
  payment_date?: string | null;
  reference?: string;
}

// Interfaz de la respuesta de la peticion de creacion de deuda
export interface ICreateModuleResponse extends IModule {}

// Interfaz de la peticion de actualizacion de deuda
export interface IUpdateModuleRequest extends IModule {}

// Interfaz de la respuesta de la peticion de actualizacion de deuda
export interface IUpdateModuleResponse extends IModule {}

// Interfaz de la peticion de eliminacion de deuda
export interface IDeleteModuleRequest {
  ids: ID[];
}

// Interfaz de la respuesta de la peticion de eliminacion de deuda
export interface IDeleteModuleResponse {
  status: boolean;
}

// Interfaz de la peticion de obtencion de deuda por id
export interface IGetModuleByIdRequest {
  id: ID;
}

// Interfaz de la respuesta de la peticion de obtencion de deuda por id
export interface IGetModuleByIdResponse extends IModule {}

// Interfaz de la peticion de desactivacion de deuda por id
export interface IDisableByIdRequest {
  id: ID;
}

// Interfaz de la respuesta de la peticion de desactivacion de deuda por id
export interface IDisableByIdResponse {
  status: boolean;
}

// Interfaz de la peticion de obtención de resumen de deudas
export interface IGetDebtSummaryRequest {
  startDate?: string;
  endDate?: string;
}

// Interfaz de la respuesta de resumen de deudas
export interface IGetDebtSummaryResponse {
  type: DebtType;
  status: DebtStatus;
  count: number;
  total_amount: number;
  paid_amount: number;
  remaining_amount: number;
}

// Interfaz de la peticion de registro de pago de deuda
export interface IPayDebtRequest {
  id: ID;
  payment_amount: number;
}

// Interfaz de la respuesta de registro de pago de deuda
export interface IPayDebtResponse extends IModule {}

// Valores iniciales para el formulario de creación
export const debtCreateInitValues: ICreateModuleRequest = {
  type: DebtType.PROVEEDOR,
  total_amount: 0,
  paid_amount: 0,
  description: "",
  related_id: undefined,
  related_type: undefined,
  due_date: undefined,
  payment_date: null,
  reference: "",
};

