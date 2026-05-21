import { managerErrors } from "../../../../../utils/managerErrors";
import { IListModuleQueryRequest, IListModuleQueryResponse } from "../../../../domain/models/admin/supplier/ModuleModel";
import { getAllRepository } from "../../../../infraestructure/repositories/admin/supplier/ModuleRepository";

// Obtiene todos los proveedores con paginación y filtros
export const getAll = async (query: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  try {
    return await getAllRepository(query);
  } catch (error) {
    console.error("Error al obtener todos los proveedores:", error);
    throw new Error(managerErrors(error));
  }
};
