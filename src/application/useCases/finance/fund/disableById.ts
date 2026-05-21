import { IDisableByIdRequest, IDisableByIdResponse } from "../../../../domain/models/finance/fund/ModuleModel";
import { disableByIdRepository } from "../../../../infraestructure/repositories/finance/fund/ModuleRepository";

export const disableById = async ({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  try {
    return await disableByIdRepository({ id });
  } catch (error) {
    console.error("Error al desactivar el fondo:", error);
    throw error;
  }
};

