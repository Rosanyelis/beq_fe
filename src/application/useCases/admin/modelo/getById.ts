import { managerErrors } from "../../../../../utils/managerErrors";
import { IGetModuleByIdRequest, IGetModuleByIdResponse } from "../../../../domain/models/admin/module/ModuleModel";
import { getByIdRepository } from "../../../../infraestructure/repositories/admin/modulo/ModuleRepository";

export const getById = async ({ id }: { id: IGetModuleByIdRequest }): Promise<IGetModuleByIdResponse> => {
  try {
    return await getByIdRepository( id );
  } catch (error) {
    console.error("Error al obtener el modelo por ID:", error);
    throw new Error(managerErrors(error));
  }
};
