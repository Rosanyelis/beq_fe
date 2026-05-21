import { verifyRecoveryCodeRepository } from "../../../infraestructure/repositories/AuthRepository";

export async function verifyRecoveryCode(email: string, verificationCode: string): Promise<string> {
  try {
    const response = await verifyRecoveryCodeRepository(email, verificationCode);
    return response?.data?.message || "Código verificado";
  } catch (error: any) {
    const backendMessage =
      error?.response?.data?.message || error?.response?.data || error?.message;
    throw new Error(backendMessage || "Código inválido");
  }
}


