import { IInventoryReportRequest, IInventoryReportResponse } from "../../../domain/models/reports/ModuleModel";
import { getInventoryReportRepository } from "../../../infraestructure/repositories/reports/ModuleRepository";

export const getInventoryReport = async ({ startDate, endDate }: IInventoryReportRequest): Promise<IInventoryReportResponse[]> => {
  try {
    return await getInventoryReportRepository({ startDate, endDate });
  } catch (error) {
    console.error("Error al obtener el reporte de inventario:", error);
    throw error;
  }
};

