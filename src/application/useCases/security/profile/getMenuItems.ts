import { MenuItem } from "../../../../domain/models/security/profileModel";
import { getMenuItemsRepository } from "../../../../infraestructure/repositories/security/ProfileRepository";

export const getMenuItems = async (): Promise<MenuItem[]> => {
  try {
    return await getMenuItemsRepository();
  } catch (error) {
    console.error("Error al obtener los items del menú:", error);
    throw new Error("No se pudieron obtener los items del menú");
  }
};
