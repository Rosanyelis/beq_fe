import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/admin/supplier/ModuleModel";
import { updateRepository } from "../../../../infraestructure/repositories/admin/supplier/ModuleRepository";
export const update = async ({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar el proveedor:", error);
    throw error;
  }
};
