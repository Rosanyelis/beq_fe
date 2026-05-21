import { managerErrors } from "../../../../../utils/managerErrors";
import { IListModuleQueryRequest, IListModuleQueryResponse } from "../../../../domain/models/admin/product/ModuleModel";
import { getAllRepository } from "../../../../infraestructure/repositories/admin/product/ModuleRepository";

export const getAll = async (query: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  try {
    return await getAllRepository(query);
  } catch (error) {
    console.error("Error al obtener todos los productos:", error);
    throw new Error(managerErrors(error));
  }
};


