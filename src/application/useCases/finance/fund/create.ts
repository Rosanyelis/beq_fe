import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/finance/fund/ModuleModel";
import { createRepository } from "../../../../infraestructure/repositories/finance/fund/ModuleRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear el fondo:", error);
    throw error;
  }
};

