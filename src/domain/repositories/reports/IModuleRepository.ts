import {
  IFinancialReportRequest,
  IFinancialReportResponse,
  ISalesReportRequest,
  ISalesReportResponse,
  ITopProductsReportRequest,
  ITopProductsReportResponse,
  ITopServicesReportRequest,
  ITopServicesReportResponse,
  ITopClientsReportRequest,
  ITopClientsReportResponse,
  IInventoryReportRequest,
  IInventoryReportResponse,
} from "../../models/reports/ModuleModel";

// Repositorio de reportes usando las interfaces correctas
export interface IModuleRepository {
  // Obtiene el reporte financiero
  getFinancialReport({ startDate, endDate }: IFinancialReportRequest): Promise<IFinancialReportResponse[]>;

  // Obtiene el reporte de ventas
  getSalesReport({ startDate, endDate, storeId }: ISalesReportRequest): Promise<ISalesReportResponse[]>;

  // Obtiene el reporte de productos más vendidos
  getTopProductsReport({ startDate, endDate, storeId }: ITopProductsReportRequest): Promise<ITopProductsReportResponse[]>;

  // Obtiene el reporte de servicios más solicitados
  getTopServicesReport({ startDate, endDate, storeId }: ITopServicesReportRequest): Promise<ITopServicesReportResponse[]>;

  // Obtiene el reporte de clientes
  getTopClientsReport({ startDate, endDate, storeId }: ITopClientsReportRequest): Promise<ITopClientsReportResponse[]>;

  // Obtiene el reporte de inventario
  getInventoryReport({ startDate, endDate }: IInventoryReportRequest): Promise<IInventoryReportResponse[]>;
}

