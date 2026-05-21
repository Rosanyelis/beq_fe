import {
  Profile,
  ProfilePayload,
} from "../../../../domain/models/security/profileModel";
import { updateProfileRepository } from "../../../../infraestructure/repositories/security/ProfileRepository";

export const updateProfile = async (
  profile: ProfilePayload
): Promise<Profile | undefined> => {
  try {
    return await updateProfileRepository(profile);
  } catch (error) {
    console.error("Error al actualizar el perfil:", error);
    throw new Error("No se pudo actualizar el perfil");
  }
};
