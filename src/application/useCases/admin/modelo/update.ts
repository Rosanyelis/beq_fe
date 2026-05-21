import { managerErrors } from "../../../../../utils/managerErrors";
import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/admin/module/ModuleModel";
import { updateRepository } from "../../../../infraestructure/repositories/admin/modulo/ModuleRepository";

export const update = async ({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar el modelo:", error);
    throw new Error(managerErrors(error));
  }
};
