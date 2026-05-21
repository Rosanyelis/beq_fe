import {
  Role,
  RolePayload,
} from "../../../../domain/models/security/roleModel";
import { createRoleRepository } from "../../../../infraestructure/repositories/security/RoleRepository";

export const createRole = async (
  role: RolePayload
): Promise<Role | undefined> => {
  try {
    return await createRoleRepository(role);
  } catch (error) {
    console.error("Error al crear rol:", error);
    return undefined;
  }
};
