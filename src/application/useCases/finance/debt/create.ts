import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/finance/debt/ModuleModel";
import { createRepository } from "../../../../infraestructure/repositories/finance/debt/ModuleRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear la deuda:", error);
    throw error;
  }
};

