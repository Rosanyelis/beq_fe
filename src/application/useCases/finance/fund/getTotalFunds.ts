import { IGetTotalFundsResponse } from "../../../../domain/models/finance/fund/ModuleModel";
import { getTotalFundsRepository } from "../../../../infraestructure/repositories/finance/fund/ModuleRepository";

export const getTotalFunds = async (): Promise<IGetTotalFundsResponse> => {
  try {
    return await getTotalFundsRepository();
  } catch (error) {
    console.error("Error al obtener el total de fondos:", error);
    throw error;
  }
};

