import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/admin/ServiceSheet/ModuleModel";
import { createRepository } from "../../../../infraestructure/repositories/admin/ServiceSheet/ModuleRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear la hoja de servicio:", error);
    throw error;
  }
};

