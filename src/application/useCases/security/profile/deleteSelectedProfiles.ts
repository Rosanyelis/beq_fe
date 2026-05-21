import { ID } from "../../../../_metronic/helpers";
import { deleteSelectedProfilesRepository } from "../../../../infraestructure/repositories/security/ProfileRepository";

export const deleteSelectedProfiles = async (
  profileIds: Array<ID>,
): Promise<void> => {
  try {
    return await deleteSelectedProfilesRepository(profileIds);
  } catch (error) {
    console.error("Error al eliminar el perfil seleccionado:", error);
    throw new Error("No se pudo eliminar el perfil seleccionado");
  }
};
