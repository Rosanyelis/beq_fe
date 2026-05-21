import { IGetModuleByIdRequest, IGetModuleByIdResponse } from "../../../../domain/models/finance/transaction/ModuleModel";
import { getByIdRepository } from "../../../../infraestructure/repositories/finance/transaction/ModuleRepository";

export const getById = async ({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  try {
    return await getByIdRepository({ id });
  } catch (error) {
    console.error("Error al obtener la transacción:", error);
    throw error;
  }
};

