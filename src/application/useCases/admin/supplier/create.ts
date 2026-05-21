import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/admin/supplier/ModuleModel";
import { createRepository } from "../../../../infraestructure/repositories/admin/supplier/ModuleRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear el proveedor:", error);
    throw error;
  }
};
