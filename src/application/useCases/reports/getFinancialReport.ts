import { IFinancialReportRequest, IFinancialReportResponse } from "../../../domain/models/reports/ModuleModel";
import { getFinancialReportRepository } from "../../../infraestructure/repositories/reports/ModuleRepository";

export const getFinancialReport = async ({ startDate, endDate }: IFinancialReportRequest): Promise<IFinancialReportResponse[]> => {
  try {
    return await getFinancialReportRepository({ startDate, endDate });
  } catch (error) {
    console.error("Error al obtener el reporte financiero:", error);
    throw error;
  }
};

