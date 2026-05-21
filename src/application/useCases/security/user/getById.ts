import { managerErrors } from "../../../../../utils/managerErrors";
import { IGetModuleByIdRequest, IGetModuleByIdResponse } from "../../../../domain/models/security/user/userModel";
import { getByIdRepository } from "../../../../infraestructure/repositories/security/user/UserRepository";

export const getById = async ({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  try {
    return await getByIdRepository({ id });
  } catch (error) {
    console.error("Error al obtener el modelo por ID:", error);
    throw new Error(managerErrors(error));
  }
};
