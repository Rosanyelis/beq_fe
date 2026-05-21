import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/finance/transaction/ModuleModel";
import { createRepository } from "../../../../infraestructure/repositories/finance/transaction/ModuleRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear la transacción:", error);
    throw error;
  }
};

