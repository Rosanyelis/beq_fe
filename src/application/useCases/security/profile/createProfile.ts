import {
  Profile,
  ProfilePayload,
} from "../../../../domain/models/security/profileModel";
import { createProfileRepository } from "../../../../infraestructure/repositories/security/ProfileRepository";

export const createProfile = async (
  profile: ProfilePayload
): Promise<Profile | undefined> => {
  try {
    return await createProfileRepository(profile);
  } catch (error) {
    console.error("Error al crear el perfil:", error);
    throw new Error("No se pudo crear el perfil");
  }
};
