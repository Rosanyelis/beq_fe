import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/admin/variableUnifere/ModuleModel";
import { updateRepository } from "../../../../infraestructure/repositories/admin/variableUnifere/ModuleRepository";

export const update = async ({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar el registro de variableUnifere:", error);
    throw error;
  }
};
