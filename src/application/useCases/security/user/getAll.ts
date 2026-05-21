import { managerErrors } from "../../../../../utils/managerErrors";
import { IListModuleQueryRequest, IListModuleQueryResponse } from "../../../../domain/models/security/user/userModel";
import { getAllRepository } from "../../../../infraestructure/repositories/security/user/UserRepository";

// debes crear la interfaz de respuesta busca la ListModuleQueryResponse para que veas el ejemplo de estructuras
export const getAll = async (query: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  try {
    return await getAllRepository(query);
  } catch (error) {
    console.error("Error al obtener todos los modelos:", error);
    throw new Error(managerErrors(error));
  }
};
