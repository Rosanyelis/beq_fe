import { managerErrors } from "../../../../../utils/managerErrors";
import { IDeleteModuleRequest, IDeleteModuleResponse, IDisableModuleByIdRequest, IDisableModuleByIdResponse } from "../../../../domain/models/admin/supplier/ModuleModel";
import { deleteRepository, disableByIdRepository } from "../../../../infraestructure/repositories/admin/supplier/ModuleRepository";

export const deleteMultiple = async ({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  try {
    return await deleteRepository({ ids });
  } catch (error) {
    console.error("Error al eliminar los proveedores:", error);
    throw new Error(managerErrors(error));
  }
};

export const disableById = async ({ id }: IDisableModuleByIdRequest): Promise<IDisableModuleByIdResponse> => {
  try {
    return await disableByIdRepository({ id });
  } catch (error) {
    console.error("Error al desactivar el proveedor:", error);
    throw new Error(managerErrors(error));
  }
};