import { ITopProductsReportRequest, ITopProductsReportResponse } from "../../../domain/models/reports/ModuleModel";
import { getTopProductsReportRepository } from "../../../infraestructure/repositories/reports/ModuleRepository";

export const getTopProductsReport = async ({ startDate, endDate, storeId }: ITopProductsReportRequest): Promise<ITopProductsReportResponse[]> => {
  try {
    return await getTopProductsReportRepository({ startDate, endDate, storeId });
  } catch (error) {
    console.error("Error al obtener el reporte de productos más vendidos:", error);
    throw error;
  }
};

