import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/admin/client/ModuleModel";
import { createRepository } from "../../../../infraestructure/repositories/admin/client/ModuleRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear el cliente:", error);
    throw error;
  }
};
