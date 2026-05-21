import { managerErrors } from "../../../../../utils/managerErrors";
import { IGetModuleByIdRequest, IGetModuleByIdResponse } from "../../../../domain/models/admin/ServiceSheet/ModuleModel";
import { getByIdRepository } from "../../../../infraestructure/repositories/admin/ServiceSheet/ModuleRepository";

export const getById = async ({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  try {
    return await getByIdRepository({ id });
  } catch (error) {
    console.error("Error al obtener hoja de servicio por ID:", error);
    throw new Error(managerErrors(error));
  }
};

