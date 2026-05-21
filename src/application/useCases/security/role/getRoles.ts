import { Role, RolesQueryResponse } from "../../../../domain/models/security/roleModel";
import { getRolesRepository } from "../../../../infraestructure/repositories/security/RoleRepository";

export const getRoles = async (query: string): Promise<Role[]> => {
  try {
    return (await getRolesRepository(query)).data?.rows || [];
  } catch (error) {
    console.error("Error al obtener roles:", error);
    throw new Error("No se pudieron obtener los roles");
  }
};
