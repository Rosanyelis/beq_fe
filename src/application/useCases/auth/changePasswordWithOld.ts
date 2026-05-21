import { AxiosError } from "axios";
import { changePasswordWithOldRepository } from "../../../infraestructure/repositories/AuthRepository";

export async function changePasswordWithOld(
  oldPassword: string,
  newPassword: string,
): Promise<string> {
  try {
    const { data } = await changePasswordWithOldRepository(oldPassword, newPassword);
    // Backend typical success shape: { code, message, data }
    return data?.message || "Contraseña actualizada correctamente";
  } catch (err) {
    const error = err as AxiosError<any>;
    const backendMessage = (error.response?.data as any)?.message || (error.response?.data as any)?.error;
    if (backendMessage) throw new Error(backendMessage);
    throw new Error("No se pudo cambiar la contraseña");
  }
}


