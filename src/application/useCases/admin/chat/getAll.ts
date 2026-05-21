import { managerErrors } from "../../../../../utils/managerErrors";
import { IListModuleQueryRequest, IListModuleQueryResponse } from "../../../../domain/models/admin/client/ModuleModel";
import { getAllRepository } from "../../../../infraestructure/repositories/admin/client/ModuleRepository";

// Obtiene todos los clientes con paginación y filtros
export const getAll = async (query: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  try {
    return await getAllRepository(query);
  } catch (error) {
    console.error("Error al obtener todos los clientes:", error);
    throw new Error(managerErrors(error));
  }
};
