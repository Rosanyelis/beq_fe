import { managerErrors } from "../../../../../utils/managerErrors";
import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/admin/module/ModuleModel";
import { createRepository } from "../../../../infraestructure/repositories/admin/modulo/ModuleRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear el modelo:", error);
    throw new Error(managerErrors(error));
  }
};
