import { IListModuleQueryRequest, IListModuleQueryResponse } from "../../../../domain/models/finance/fund/ModuleModel";
import { getAllRepository } from "../../../../infraestructure/repositories/finance/fund/ModuleRepository";

export const getAll = async ({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  try {
    return await getAllRepository({ query });
  } catch (error) {
    console.error("Error al obtener los fondos:", error);
    throw error;
  }
};

