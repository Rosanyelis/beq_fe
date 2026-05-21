import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/admin/ServiceSheet/ModuleModel";
import { updateRepository } from "../../../../infraestructure/repositories/admin/ServiceSheet/ModuleRepository";

export const update = async ({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar la hoja de servicio:", error);
    throw error;
  }
};

