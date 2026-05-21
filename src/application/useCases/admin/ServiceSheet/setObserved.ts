import { ISetObservedRequest, ISetObservedResponse } from "../../../../domain/models/admin/ServiceSheet/ModuleModel";
import { setObservedRepository } from "../../../../infraestructure/repositories/admin/ServiceSheet/ModuleRepository";

export const setObserved = async ({ payload }: { payload: ISetObservedRequest }): Promise<ISetObservedResponse> => {
  try {
    return await setObservedRepository({ payload });
  } catch (error) {
    console.error("Error al marcar hoja de servicio como observada:", error);
    throw error;
  }
};

