// NOTA cada interfaz para una peticion debe tener interfaz de salida y respuesta

import { ID } from "../../../../_metronic/helpers";

// Interfaz principal
export interface IModule {
  id?: number;
  inventario_tipo_origen_id: number;
  fecha: Date;
  inventario_tipo_documento_id: number;
  inventario_documento_id: number;
  articulo_id: number;
  inventario_tipo_operacion_id: number;
  cantidad: number;
  costo_unitario: number;
  costo_total: number;
  final_cantidad: number;
  final_costo_unitario: number;
  final_costo_total: number;
  fecha_creacion: Date;
  usuario_creacion: number;
  fecha_modificacion: Date;
  usuario_modificacion: number;
  tenant_id: string;
  supplier_id: number | null;
  store_id: number;
  warehouse_id: number;
  status: boolean;
  is_deleted: boolean;
}

// esta es la interfaz de la peticion de consulta de lista de items
export interface IListModuleQueryRequest {
  query: string;
}

// seria la interfaz de los item que se muestran en la tabla
export interface IListItem {
  id: number;
  inventario_tipo_origen_id: number;
  fecha: Date;
  inventario_tipo_documento_id: number;
  inventario_documento_id: number;
  articulo_id: number;
  inventario_tipo_operacion_id: number;
  cantidad: number;
  costo_unitario: number;
  costo_total: number;
  final_cantidad: number;
  final_costo_unitario: number;
  final_costo_total: number;
  fecha_creacion: Date;
  usuario_creacion: number;
  fecha_modificacion: Date;
  usuario_modificacion: number;
  tenant_id: string;
  supplier_id: number;
  store_id: number;
  store_name: string;
  inventario_tipo_origen_nombre: string;
  articulo_name: string;
  inventario_tipo_operacion_name: string;
  supplier_name: string;
  warehouse_name: string;
  status: boolean;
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
  status: boolean;
  inventario_tipo_origen_id: number;
  fecha: Date;
  inventario_tipo_documento_id: number;
  inventario_documento_id: number;
  articulo_id: number;
  inventario_tipo_operacion_id: number;
  cantidad: number;
  costo_unitario: number | null;
  costo_total: number | null;
  supplier_id: number | null;
  store_id: number;
  warehouse_id: number;
}


// esta es la interfaz de la respuesta de la peticion de creacion de item
export interface ICreateModuleResponse extends IModule {}

// esta es la interfaz de la peticion de actualizacion de item
export interface IUpdateModuleRequest extends ICreateModuleRequest {
  inventario_id: number;
}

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

// Valores iniciales para el formulario de creación
export const inventoryCreateInitValues: ICreateModuleRequest = {
  inventario_tipo_origen_id: 0,
  fecha: new Date(),
  inventario_tipo_documento_id: 0,
  inventario_documento_id: 0,
  articulo_id: 0,
  inventario_tipo_operacion_id: 0,
  cantidad: 0,
  costo_unitario: null,
  costo_total: null,
  supplier_id: null,
  store_id: 0,
  warehouse_id: 0,
  status: true,
};
