import { IListModuleQueryRequest, IListModuleQueryResponse } from "../../../../domain/models/finance/debt/ModuleModel";
import { getAllRepository } from "../../../../infraestructure/repositories/finance/debt/ModuleRepository";

export const getAll = async ({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  try {
    return await getAllRepository({ query });
  } catch (error) {
    console.error("Error al obtener las deudas:", error);
    throw error;
  }
};

