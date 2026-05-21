import { IDeleteModuleRequest, IDeleteModuleResponse } from "../../../../domain/models/finance/fund/ModuleModel";
import { deleteRepository } from "../../../../infraestructure/repositories/finance/fund/ModuleRepository";

export const deleteFund = async ({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  try {
    return await deleteRepository({ ids });
  } catch (error) {
    console.error("Error al eliminar el fondo:", error);
    throw error;
  }
};

