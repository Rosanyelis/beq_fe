import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/admin/equipment/ModuleModel";
import { updateRepository } from "../../../../infraestructure/repositories/admin/equipment/ModuleRepository";

export const update = async ({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar el modelo:", error);
    throw error;
  }
};
