import { managerErrors } from "../../../../../utils/managerErrors";
import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/admin/service/ModuleModel";
import { createRepository } from "../../../../infraestructure/repositories/admin/service/ModuleRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear el servicio:", error);
    throw error;
  }
};
