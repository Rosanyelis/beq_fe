import { IGetModuleByIdRequest, IGetModuleByIdResponse } from "../../../../domain/models/finance/debt/ModuleModel";
import { getByIdRepository } from "../../../../infraestructure/repositories/finance/debt/ModuleRepository";

export const getById = async ({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  try {
    return await getByIdRepository({ id });
  } catch (error) {
    console.error("Error al obtener la deuda:", error);
    throw error;
  }
};

