import { managerErrors } from "../../../../../utils/managerErrors";
import { IDeleteModuleRequest, IDeleteModuleResponse, IDisableByIdRequest, IDisableByIdResponse } from "../../../../domain/models/admin/variableUnifere/ModuleModel";
import { deleteRepository, disableByIdRepository } from "../../../../infraestructure/repositories/admin/variableUnifere/ModuleRepository";

export const deleteMultiple = async ({ ids, tableName }: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  try {
    return await deleteRepository({ ids, tableName });
  } catch (error) {
    console.error("Error al eliminar los registros de variableUnifere:", error);
    throw new Error(managerErrors(error));
  }
};

export const disableById = async ({ id, table_name }: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  try {
    return await disableByIdRepository({ id, table_name });
  } catch (error) {
    console.error("Error al alternar estado del registro de variableUnifere:", error);
    throw new Error(managerErrors(error));
  }
};