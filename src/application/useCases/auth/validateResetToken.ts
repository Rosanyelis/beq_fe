import { validateResetTokenRepository } from "../../../infraestructure/repositories/AuthRepository";

export async function validateResetToken(token: string): Promise<boolean> {
  try {
    const response = await validateResetTokenRepository(token);
    return response.data.IsValid;
  } catch (error) {
    throw new Error("Error al validar el token");
  }
}
