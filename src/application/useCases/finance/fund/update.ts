import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/finance/fund/ModuleModel";
import { updateRepository } from "../../../../infraestructure/repositories/finance/fund/ModuleRepository";

export const update = async (payload: IUpdateModuleRequest): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar el fondo:", error);
    throw error;
  }
};

