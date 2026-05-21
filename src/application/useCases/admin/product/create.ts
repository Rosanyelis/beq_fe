import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/admin/product/ModuleModel";
import { createRepository } from "../../../../infraestructure/repositories/admin/product/ModuleRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear el producto:", error);
    throw error;
  }
};
