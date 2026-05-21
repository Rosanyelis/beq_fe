import { ID } from "../../../../_metronic/helpers";
import { Role } from "../../../../domain/models/security/roleModel";
import { getRoleByIdRepository } from "../../../../infraestructure/repositories/security/RoleRepository";

export const getRoleById = async (id: ID): Promise<Role | undefined> => {
  try {
    return await getRoleByIdRepository(id);
  } catch (error) {
    console.error("Error al obtener rol por ID:", error);
    return undefined;
  }
};
