import { managerErrors } from "../../../../../utils/managerErrors";
import { IGetModuleByIdRequest, IGetModuleByIdResponse } from "../../../../domain/models/admin/service/ModuleModel";
import { getByIdRepository } from "../../../../infraestructure/repositories/admin/service/ModuleRepository";

export const getById = async ({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  try {
    return await getByIdRepository({ id });
  } catch (error) {
    console.error("Error al obtener el servicio por ID:", error);
    throw new Error(managerErrors(error));
  }
};
