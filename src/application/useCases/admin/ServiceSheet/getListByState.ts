import { managerErrors } from "../../../../../utils/managerErrors";
import { IListByStateResponse, IListByStateFilters } from "../../../../domain/models/admin/ServiceSheet/ModuleModel";
import { getListByStateRepository } from "../../../../infraestructure/repositories/admin/ServiceSheet/ModuleRepository";

export const getListByState = async (filters?: IListByStateFilters): Promise<IListByStateResponse> => {
  try {
    return await getListByStateRepository(filters);
  } catch (error) {
    console.error("Error al obtener hojas de servicio por estado:", error);
    throw new Error(managerErrors(error));
  }
};

