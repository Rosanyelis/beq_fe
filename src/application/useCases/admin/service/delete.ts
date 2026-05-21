import { managerErrors } from "../../../../../utils/managerErrors";
import { IDeleteModuleRequest, IDeleteModuleResponse, IDisableByIdRequest, IDisableByIdResponse } from "../../../../domain/models/admin/service/ModuleModel";
import { deleteRepository, disableByIdRepository } from "../../../../infraestructure/repositories/admin/service/ModuleRepository";

export const deleteMultiple = async ({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  try {
    return await deleteRepository({ ids });
  } catch (error) {
    console.error("Error al eliminar los servicios:", error);
    throw new Error(managerErrors(error));
  }
};

export const disableById = async ({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  try {
    return await disableByIdRepository({ id });
  } catch (error) {
    console.error("Error al desactivar el servicio:", error);
    throw new Error(managerErrors(error));
  }
};