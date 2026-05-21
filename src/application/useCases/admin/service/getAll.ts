import { managerErrors } from "../../../../../utils/managerErrors";
import { IListModuleQueryRequest, IListModuleQueryResponse } from "../../../../domain/models/admin/service/ModuleModel";
import { getAllRepository } from "../../../../infraestructure/repositories/admin/service/ModuleRepository";

// Obtiene todos los servicios con paginación y filtros
export const getAll = async (query: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  try {
    return await getAllRepository(query);
  } catch (error) {
    console.error("Error al obtener todos los servicios:", error);
    throw new Error(managerErrors(error));
  }
};
