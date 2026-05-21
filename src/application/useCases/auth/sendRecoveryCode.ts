import { sendRecoveryCodeRepository } from "../../../infraestructure/repositories/AuthRepository";

export async function sendRecoveryCode(email: string): Promise<string> {
  try {
    const response = await sendRecoveryCodeRepository(email);
    // Backend 200: code sent
    return response?.data?.message || "Código enviado";
  } catch (error: any) {
    const backendMessage =
      error?.response?.data?.message || error?.response?.data || error?.message;
    throw new Error(backendMessage || "No se pudo enviar el código");
  }
}


