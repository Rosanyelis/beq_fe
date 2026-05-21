import { IDeleteModuleRequest, IDeleteModuleResponse } from "../../../../domain/models/finance/debt/ModuleModel";
import { deleteRepository } from "../../../../infraestructure/repositories/finance/debt/ModuleRepository";

export const deleteDebt = async ({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  try {
    return await deleteRepository({ ids });
  } catch (error) {
    console.error("Error al eliminar la deuda:", error);
    throw error;
  }
};

