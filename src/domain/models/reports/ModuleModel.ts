// Modelos para los diferentes tipos de reportes

// Interfaz de la peticion de reporte financiero
export interface IFinancialReportRequest {
  startDate?: string;
  endDate?: string;
}

// Interfaz de la respuesta de reporte financiero
export interface IFinancialReportResponse {
  date: string;
  ingresos: number;
  egresos: number;
  balance: number;
}

// Interfaz de la peticion de reporte de ventas
export interface ISalesReportRequest {
  startDate?: string;
  endDate?: string;
  storeId?: number;
}

// Interfaz de la respuesta de reporte de ventas
export interface ISalesReportResponse {
  status: string;
  cantidad: number;
  subtotal_servicios: number;
  subtotal_productos: number;
  extra_amount: number;
  discount: number;
  total: number;
}

// Interfaz de la peticion de reporte de productos más vendidos
export interface ITopProductsReportRequest {
  startDate?: string;
  endDate?: string;
  storeId?: number;
}

// Interfaz de la respuesta de reporte de productos más vendidos
export interface ITopProductsReportResponse {
  product_id: number;
  product_name: string;
  product_code: string;
  cantidad_vendida: number;
  total_ventas: number;
}

// Interfaz de la peticion de reporte de servicios más solicitados
export interface ITopServicesReportRequest {
  startDate?: string;
  endDate?: string;
  storeId?: number;
}

// Interfaz de la respuesta de reporte de servicios más solicitados
export interface ITopServicesReportResponse {
  service_id: number;
  service_name: string;
  service_code: string;
  cantidad_solicitada: number;
  total_ventas: number;
}

// Interfaz de la peticion de reporte de clientes
export interface ITopClientsReportRequest {
  startDate?: string;
  endDate?: string;
  storeId?: number;
}

// Interfaz de la respuesta de reporte de clientes
export interface ITopClientsReportResponse {
  client_id: number;
  client_name: string;
  document_number: string;
  cantidad_compras: number;
  total_gastado: number;
}

// Interfaz de la peticion de reporte de inventario
export interface IInventoryReportRequest {
  startDate?: string;
  endDate?: string;
}

// Interfaz de la respuesta de reporte de inventario
export interface IInventoryReportResponse {
  product_id: number;
  product_name: string;
  product_code: string;
  entradas: number;
  salidas: number;
  stock_actual: number;
  costo_unitario: number;
}

