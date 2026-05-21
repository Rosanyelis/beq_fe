import { ITopServicesReportRequest, ITopServicesReportResponse } from "../../../domain/models/reports/ModuleModel";
import { getTopServicesReportRepository } from "../../../infraestructure/repositories/reports/ModuleRepository";

export const getTopServicesReport = async ({ startDate, endDate, storeId }: ITopServicesReportRequest): Promise<ITopServicesReportResponse[]> => {
  try {
    return await getTopServicesReportRepository({ startDate, endDate, storeId });
  } catch (error) {
    console.error("Error al obtener el reporte de servicios más solicitados:", error);
    throw error;
  }
};

