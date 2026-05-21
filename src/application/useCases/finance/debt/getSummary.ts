import { IGetDebtSummaryRequest, IGetDebtSummaryResponse } from "../../../../domain/models/finance/debt/ModuleModel";
import { getSummaryRepository } from "../../../../infraestructure/repositories/finance/debt/ModuleRepository";

export const getSummary = async ({ startDate, endDate }: IGetDebtSummaryRequest): Promise<IGetDebtSummaryResponse[]> => {
  try {
    return await getSummaryRepository({ startDate, endDate });
  } catch (error) {
    console.error("Error al obtener el resumen de deudas:", error);
    throw error;
  }
};

