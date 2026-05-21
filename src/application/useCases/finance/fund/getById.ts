import { IGetModuleByIdRequest, IGetModuleByIdResponse } from "../../../../domain/models/finance/fund/ModuleModel";
import { getByIdRepository } from "../../../../infraestructure/repositories/finance/fund/ModuleRepository";

export const getById = async ({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  try {
    return await getByIdRepository({ id });
  } catch (error) {
    console.error("Error al obtener el fondo:", error);
    throw error;
  }
};

