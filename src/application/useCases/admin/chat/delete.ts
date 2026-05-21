import { managerErrors } from "../../../../../utils/managerErrors";
import { IDeleteModuleRequest, IDeleteModuleResponse, IDisableByIdRequest, IDisableByIdResponse } from "../../../../domain/models/admin/client/ModuleModel";
import { deleteRepository, disableByIdRepository, disableVIPByIdRepository } from "../../../../infraestructure/repositories/admin/client/ModuleRepository";

export const deleteMultiple = async ({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  try {
    return await deleteRepository({ ids });
  } catch (error) {
    console.error("Error al eliminar los clientes:", error);
    throw new Error(managerErrors(error));
  }
};

export const disableById = async ({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  try {
    return await disableByIdRepository({ id });
  } catch (error) {
    console.error("Error al desactivar el cliente:", error);
    throw new Error(managerErrors(error));
  }
};

export const disableVIPById = async ({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  try {
    return await disableVIPByIdRepository({ id });
  } catch (error) {
    console.error("Error al desactivar el VIP del cliente:", error);
    throw new Error(managerErrors(error));
  }
};