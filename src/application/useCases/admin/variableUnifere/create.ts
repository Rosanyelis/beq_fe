import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/admin/variableUnifere/ModuleModel";
import { createRepository } from "../../../../infraestructure/repositories/admin/variableUnifere/ModuleRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear el registro de variableUnifere:", error);
    throw error;
  }
};
