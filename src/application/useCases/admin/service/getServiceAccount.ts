import { managerErrors } from "../../../../../utils/managerErrors";
import { IGetServiceAccountResponse } from "../../../../domain/models/admin/service/ModuleModel";
import { getServiceAccountRepository } from "../../../../infraestructure/repositories/admin/service/ModuleRepository";

export const getServiceAccount = async (): Promise<IGetServiceAccountResponse> => {
  try {
    return await getServiceAccountRepository();
  } catch (error) {
    console.error("Error al obtener la cuenta del servicio:", error);
    throw new Error(managerErrors(error));
  }
};
