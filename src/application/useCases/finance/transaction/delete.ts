import { IDeleteModuleRequest, IDeleteModuleResponse } from "../../../../domain/models/finance/transaction/ModuleModel";
import { deleteRepository } from "../../../../infraestructure/repositories/finance/transaction/ModuleRepository";

export const deleteTransaction = async ({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  try {
    return await deleteRepository({ ids });
  } catch (error) {
    console.error("Error al eliminar la transacción:", error);
    throw error;
  }
};

