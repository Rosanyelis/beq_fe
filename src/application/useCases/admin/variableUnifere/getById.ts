import { managerErrors } from "../../../../../utils/managerErrors";
import { IGetModuleByIdRequest, IGetModuleByIdResponse } from "../../../../domain/models/admin/variableUnifere/ModuleModel";
import { getByIdRepository } from "../../../../infraestructure/repositories/admin/variableUnifere/ModuleRepository";

export const getById = async ({ id, table_name }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  try {
    return await getByIdRepository({ id, table_name });
  } catch (error) {
    console.error("Error al obtener el registro de variableUnifere por ID:", error);
    throw new Error(managerErrors(error));
  }
};
