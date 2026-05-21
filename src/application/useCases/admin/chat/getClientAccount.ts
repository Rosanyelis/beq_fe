import { managerErrors } from "../../../../../utils/managerErrors";
import { IGetClientAccountResponse } from "../../../../domain/models/admin/client/ModuleModel";
import { getClientAccountRepository } from "../../../../infraestructure/repositories/admin/client/ModuleRepository";

export const getClientAccount = async (): Promise<IGetClientAccountResponse> => {
  try {
    return await getClientAccountRepository();
  } catch (error) {
    console.error("Error al obtener la cuenta del cliente:", error);
    throw new Error(managerErrors(error));
  }
};
