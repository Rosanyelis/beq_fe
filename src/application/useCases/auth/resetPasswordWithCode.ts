import { resetPasswordWithCodeRepository } from "../../../infraestructure/repositories/AuthRepository";

export async function resetPasswordWithCode(
  email: string,
  password: string,
  verificationCode: string,
): Promise<string> {
  try {
    const response = await resetPasswordWithCodeRepository(email, password, verificationCode);
    return response?.data?.message || "Contraseña actualizada";
  } catch (error: any) {
    const backendMessage =
      error?.response?.data?.message || error?.response?.data || error?.message;
    throw new Error(backendMessage || "No se pudo actualizar la contraseña");
  }
}


