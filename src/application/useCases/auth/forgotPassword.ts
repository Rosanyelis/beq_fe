import { requestPasswordRepository } from "../../../infraestructure/repositories/AuthRepository";

export async function requestPassword(
  field: "email" | "username",
  value: string,
): Promise<string> {
  try {
    const response = await requestPasswordRepository(field, value);
    return response.data.Message;
  } catch (error: any) {
    const backendMessage =
      error.response?.data?.message || error.response?.data || error.message;

    throw new Error(backendMessage);
  }
}
