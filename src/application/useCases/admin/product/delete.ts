import { managerErrors } from "../../../../../utils/managerErrors";
import { IDeleteModuleRequest, IDeleteModuleResponse, IDisableByIdRequest, IDisableByIdResponse } from "../../../../domain/models/admin/product/ModuleModel";
import { deleteRepository, disableByIdRepository } from "../../../../infraestructure/repositories/admin/product/ModuleRepository";

export const deleteMultiple = async ({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  try {
    return await deleteRepository({ ids });
  } catch (error) {
    console.error("Error al deshabilitar los productos por lote:", error);
    throw new Error(managerErrors(error));
  }
};

export const disableById = async ({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  try {
    return await disableByIdRepository({ id });
  } catch (error) {
    console.error("Error al habilitar/deshabilitar el producto:", error);
    throw new Error(managerErrors(error));
  }
};


