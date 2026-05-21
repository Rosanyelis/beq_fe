import { managerErrors } from "../../../../../utils/managerErrors";
import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/security/user/userModel";
import { updateRepository } from "../../../../infraestructure/repositories/security/user/UserRepository";

export const update = async ({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar el modelo:", error);
    throw error;
  }
};
