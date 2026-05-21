import { IUpdateModuleRequest, IUpdateModuleResponse } from "../../../../domain/models/finance/transaction/ModuleModel";
import { updateRepository } from "../../../../infraestructure/repositories/finance/transaction/ModuleRepository";

export const update = async (payload: IUpdateModuleRequest): Promise<IUpdateModuleResponse> => {
  try {
    return await updateRepository({ payload });
  } catch (error) {
    console.error("Error al actualizar la transacción:", error);
    throw error;
  }
};

