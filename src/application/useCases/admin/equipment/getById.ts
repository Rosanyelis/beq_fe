import { IGetModuleByIdRequest, IGetModuleByIdResponse } from "../../../../domain/models/admin/equipment/ModuleModel";
import { getByIdRepository } from "../../../../infraestructure/repositories/admin/equipment/ModuleRepository";

export const getById = async ({ id }: IGetModuleByIdRequest ): Promise<IGetModuleByIdResponse> => {
  try {
    return await getByIdRepository( { id } );
  } catch (error) {
    console.error("Error al obtener el modelo por ID:", error);
    throw error;
  }
};
