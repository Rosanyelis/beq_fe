import { managerErrors } from "../../../../../utils/managerErrors";
import { IDeleteModuleRequest, IDeleteModuleResponse, IDisableByIdRequest, IDisableByIdResponse } from "../../../../domain/models/admin/ServiceSheet/ModuleModel";
import { deleteRepository, disableByIdRepository, getReportRepository, getReportWithSignatureRepository } from "../../../../infraestructure/repositories/admin/ServiceSheet/ModuleRepository";

export const deleteMultiple = async ({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  try {
    return await deleteRepository({ ids });
  } catch (error) {
    console.error("Error al eliminar la hoja de servicio:", error);
    throw new Error(managerErrors(error));
  }
};

export const disableById = async ({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  try {
    return await disableByIdRepository({ id });
  } catch (error) {
    console.error("Error al desactivar la hoja de servicio:", error);
    throw new Error(managerErrors(error));
  }
};

export const getReport = async ({ id }: { id: number }): Promise<Blob> => {
  try {
    return await getReportRepository({ id });
  } catch (error) {
    console.error("Error al obtener el reporte de la hoja de servicio:", error);
    throw new Error(managerErrors(error));
  }
};

export const getReportWithSignature = async ({ id, img_firma }: { id: number; img_firma: string }): Promise<{ url: string }> => {
  try {
    return await getReportWithSignatureRepository({ id, img_firma });
  } catch (error) {
    console.error("Error al obtener el reporte firmado de la hoja de servicio:", error);
    throw new Error(managerErrors(error));
  }
};

