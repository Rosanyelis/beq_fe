import {
  Role,
  RolePayload,
} from "../../../../domain/models/security/roleModel";
import { updateRoleRepository } from "../../../../infraestructure/repositories/security/RoleRepository";

export const updateRole = async (
  role: RolePayload
): Promise<Role | undefined> => {
  try {
    return await updateRoleRepository(role);
  } catch (error) {
    console.error("Error al actualizar rol:", error);
    return undefined;
  }
};
