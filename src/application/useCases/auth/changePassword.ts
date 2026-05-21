import { changePasswordRepository } from "../../../infraestructure/repositories/AuthRepository";

export async function changePassword(
  newPassword: string,
  token: string,
): Promise<void> {
  try {
    await changePasswordRepository(newPassword, token);
  } catch (error) {
    throw new Error("Error al cambiar la contraseña");
  }
}
