import { IDisableByIdRequest, IDisableByIdResponse } from "../../../../domain/models/finance/debt/ModuleModel";
import { disableByIdRepository } from "../../../../infraestructure/repositories/finance/debt/ModuleRepository";

export const disableById = async ({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  try {
    return await disableByIdRepository({ id });
  } catch (error) {
    console.error("Error al desactivar la deuda:", error);
    throw error;
  }
};

