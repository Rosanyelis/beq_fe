import { managerErrors } from "../../../../../utils/managerErrors";
import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/admin/service/ModuleModel";
import { updateRepository } from "../../../../infraestructure/repositories/admin/service/ModuleRepository";

export const update = async ({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar el servicio:", error);
    throw error;
  }
};
