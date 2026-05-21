import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/admin/product/ModuleModel";
import { updateRepository } from "../../../../infraestructure/repositories/admin/product/ModuleRepository";

export const update = async ({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar el producto:", error);
    throw error;
  }
};
