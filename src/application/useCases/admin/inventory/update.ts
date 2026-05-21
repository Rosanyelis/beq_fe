import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/admin/inventory/ModuleModel";
import { updateRepository } from "../../../../infraestructure/repositories/admin/inventory/ModuleRepository";

export const update = async ({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar el inventario:", error);
    throw error;
  }
};
