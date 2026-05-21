import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/admin/client/ModuleModel";
import { updateRepository } from "../../../../infraestructure/repositories/admin/client/ModuleRepository";

export const update = async ({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar el cliente:", error);
    throw error;
  }
};
