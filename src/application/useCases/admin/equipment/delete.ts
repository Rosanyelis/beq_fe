import { IDeleteModuleRequest, IDeleteModuleResponse, IDisableByIdRequest, IDisableByIdResponse } from "../../../../domain/models/admin/equipment/ModuleModel";
import { deleteRepository, disableByIdRepository } from "../../../../infraestructure/repositories/admin/equipment/ModuleRepository";

export const deleteMultiple = async ({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  try {
    return await deleteRepository({ ids });
  } catch (error) {
    console.error("Error al eliminar el modelo:", error);
    throw error;
  }
};

export const disableById = async ({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  try {
    return await disableByIdRepository( { id } );
  } catch (error) {
    console.error("Error al desactivar el modelo:", error);
    throw error;
  }
};