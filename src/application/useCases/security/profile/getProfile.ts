import { ProfileQueryResponse } from "../../../../domain/models/security/profileModel";
import { getProfileRepository } from "../../../../infraestructure/repositories/security/ProfileRepository";

export const getProfile = async (
  query: string,
): Promise<ProfileQueryResponse> => {
  try {
    return await getProfileRepository(query);
  } catch (error) {
    console.error("Error al obtener el perfil:", error);
    throw new Error("No se pudo obtener el perfil");
  }
};
