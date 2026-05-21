import { managerErrors } from "../../../../../utils/managerErrors";
import { IListModuleQueryRequest, IListModuleQueryResponse } from "../../../../domain/models/admin/ServiceSheet/ModuleModel";
import { getAllRepository } from "../../../../infraestructure/repositories/admin/ServiceSheet/ModuleRepository";

export const getAll = async (query: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  try {
    return await getAllRepository(query);
  } catch (error) {
    console.error("Error al obtener hojas de servicio:", error);
    throw new Error(managerErrors(error));
  }
};

