import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/admin/inventory/ModuleModel";
import { createRepository } from "../../../../infraestructure/repositories/admin/inventory/ModuleRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear el inventario:", error);
    throw error;
  }
};
