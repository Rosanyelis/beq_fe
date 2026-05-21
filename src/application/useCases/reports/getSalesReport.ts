import { ISalesReportRequest, ISalesReportResponse } from "../../../domain/models/reports/ModuleModel";
import { getSalesReportRepository } from "../../../infraestructure/repositories/reports/ModuleRepository";

export const getSalesReport = async ({ startDate, endDate, storeId }: ISalesReportRequest): Promise<ISalesReportResponse[]> => {
  try {
    return await getSalesReportRepository({ startDate, endDate, storeId });
  } catch (error) {
    console.error("Error al obtener el reporte de ventas:", error);
    throw error;
  }
};

