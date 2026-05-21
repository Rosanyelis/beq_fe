import { managerErrors } from "../../../../../utils/managerErrors";
import { IListModuleQueryRequest, IListModuleQueryResponse } from "../../../../domain/models/admin/variableUnifere/ModuleModel";
import { getAllRepository } from "../../../../infraestructure/repositories/admin/variableUnifere/ModuleRepository";

// Obtiene todos los registros de variableUnifere con paginación y filtros
export const getAll = async (query: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  try {
    return await getAllRepository(query);
  } catch (error) {
    console.error("Error al obtener todos los registros de variableUnifere:", error);
    throw new Error(managerErrors(error));
  }
};
