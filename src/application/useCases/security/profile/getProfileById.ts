import { ID } from "../../../../_metronic/helpers";
import { Profile } from "../../../../domain/models/security/profileModel";
import { getProfileByIdRepository } from "../../../../infraestructure/repositories/security/ProfileRepository";

export const getProfileById = async (id: ID): Promise<Profile | undefined> => {
  try {
    return await getProfileByIdRepository(id);
  } catch (error) {
    console.error("Error al obtener el perfil:", error);
    throw new Error("No se pudo obtener el perfil");
  }
};
