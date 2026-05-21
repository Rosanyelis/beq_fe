import { IListModuleQueryRequest, IListModuleQueryResponse } from "../../../../domain/models/finance/transaction/ModuleModel";
import { getAllRepository } from "../../../../infraestructure/repositories/finance/transaction/ModuleRepository";

export const getAll = async ({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  try {
    return await getAllRepository({ query });
  } catch (error) {
    console.error("Error al obtener las transacciones:", error);
    throw error;
  }
};

