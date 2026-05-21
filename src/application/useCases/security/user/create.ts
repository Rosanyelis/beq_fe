import { managerErrors } from "../../../../../utils/managerErrors";
import { ICreateModuleRequest, ICreateModuleResponse } from "../../../../domain/models/security/user/userModel";
import { createRepository } from "../../../../infraestructure/repositories/security/user/UserRepository";

export const create = async (payload: ICreateModuleRequest): Promise<ICreateModuleResponse> => {
  try {
    return await createRepository({ payload });
  } catch (error) {
    console.error("Error al crear el modelo:", error);
    throw error;
  }
};
