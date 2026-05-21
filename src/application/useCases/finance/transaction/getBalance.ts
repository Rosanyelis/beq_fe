import { IGetBalanceRequest, IGetBalanceResponse } from "../../../../domain/models/finance/transaction/ModuleModel";
import { getBalanceRepository } from "../../../../infraestructure/repositories/finance/transaction/ModuleRepository";

export const getBalance = async ({ startDate, endDate }: IGetBalanceRequest): Promise<IGetBalanceResponse> => {
  try {
    return await getBalanceRepository({ startDate, endDate });
  } catch (error) {
    console.error("Error al obtener el balance financiero:", error);
    throw error;
  }
};

