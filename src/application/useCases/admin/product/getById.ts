import { managerErrors } from "../../../../../utils/managerErrors";
import { IGetModuleByIdRequest, IGetModuleByIdResponse } from "../../../../domain/models/admin/product/ModuleModel";
import { getByIdRepository } from "../../../../infraestructure/repositories/admin/product/ModuleRepository";

export const getById = async ({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  try {
    return await getByIdRepository({ id });
  } catch (error) {
    console.error("Error al obtener el producto por ID:", error);
    throw new Error(managerErrors(error));
  }
};


