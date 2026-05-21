import { ITopClientsReportRequest, ITopClientsReportResponse } from "../../../domain/models/reports/ModuleModel";
import { getTopClientsReportRepository } from "../../../infraestructure/repositories/reports/ModuleRepository";

export const getTopClientsReport = async ({ startDate, endDate, storeId }: ITopClientsReportRequest): Promise<ITopClientsReportResponse[]> => {
  try {
    return await getTopClientsReportRepository({ startDate, endDate, storeId });
  } catch (error) {
    console.error("Error al obtener el reporte de clientes:", error);
    throw error;
  }
};

