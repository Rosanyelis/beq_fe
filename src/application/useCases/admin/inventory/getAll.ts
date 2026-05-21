import { managerErrors } from "../../../../../utils/managerErrors";
import { IListModuleQueryRequest, IListModuleQueryResponse } from "../../../../domain/models/admin/inventory/ModuleModel";
import { getAllRepository } from "../../../../infraestructure/repositories/admin/inventory/ModuleRepository";

// Obtiene todos los inventarios con paginación y filtros
export const getAll = async (query: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  try {
    return await getAllRepository(query);
  } catch (error) {
    console.error("Error al obtener todos los inventarios:", error);
    throw new Error(managerErrors(error));
  }
};
