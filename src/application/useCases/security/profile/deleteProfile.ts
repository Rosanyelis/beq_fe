import { ID } from "../../../../_metronic/helpers";
import { deleteProfileRepository } from "../../../../infraestructure/repositories/security/ProfileRepository";

export const deleteProfile = async (profileId: ID): Promise<void> => {
  try {
    return await deleteProfileRepository(profileId);
  } catch (error) {
    console.error("Error al eliminar el perfil:", error);
    throw new Error("No se pudo eliminar el perfil");
  }
};
