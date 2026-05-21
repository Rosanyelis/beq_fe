import { managerErrors } from "../../../../../utils/managerErrors";
import { IDeleteModuleRequest, IDeleteModuleResponse, IDisableByIdRequest, IDisableByIdResponse } from "../../../../domain/models/security/user/userModel";
import { deleteRepository, disableByIdRepository } from "../../../../infraestructure/repositories/security/user/UserRepository";

export const deleteMultiple = async ({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  try {
    return await deleteRepository({ ids });
  } catch (error) {
    console.error("Error al eliminar el modelo:", error);
    throw new Error(managerErrors(error));
  }
};
export const disableById = async ({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  try {
    return await disableByIdRepository( { id } );
  } catch (error) {
    console.error("Error al desactivar el modelo:", error);
    throw new Error(managerErrors(error));
  }
};