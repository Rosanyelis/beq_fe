import { IListModuleQueryRequest, IListModuleQueryResponse } from "../../../../domain/models/admin/equipment/ModuleModel";
import { getAllRepository } from "../../../../infraestructure/repositories/admin/equipment/ModuleRepository";

// debes crear la interfaz de respuesta busca la ListModuleQueryResponse para que veas el ejemplo de estructuras
export const getAll = async (query: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  try {
    return await getAllRepository(query);
  } catch (error) {
    console.error("Error al obtener todos los modelos:", error);
    throw error;
  }
};
