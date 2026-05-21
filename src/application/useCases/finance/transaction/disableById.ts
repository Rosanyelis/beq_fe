import { IDisableByIdRequest, IDisableByIdResponse } from "../../../../domain/models/finance/transaction/ModuleModel";
import { disableByIdRepository } from "../../../../infraestructure/repositories/finance/transaction/ModuleRepository";

export const disableById = async ({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  try {
    return await disableByIdRepository({ id });
  } catch (error) {
    console.error("Error al desactivar la transacción:", error);
    throw error;
  }
};

