import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/finance/debt/ModuleModel";
import { updateRepository } from "../../../../infraestructure/repositories/finance/debt/ModuleRepository";

export const update = async (payload: IUpdateModuleRequest): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar la deuda:", error);
    throw error;
  }
};

