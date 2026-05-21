import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/admin/equipment/ModuleModel";
import { createRepository } from "../../../../infraestructure/repositories/admin/equipment/ModuleRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear el modelo:", error);
    throw error;
  }
};
