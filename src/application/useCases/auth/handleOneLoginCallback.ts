import { loginWithOneLoginRepository } from "../../../infraestructure/repositories/AuthRepository";

export async function handleOneLoginCallback(
  code: string,
  receivedState: string,
): Promise<any> {
  const savedState = sessionStorage.getItem("oneLoginState");

  if (!code) {
    throw new Error("Código de autorización no recibido");
  }

  if (!receivedState || receivedState !== savedState) {
    throw new Error("Error de validación de seguridad");
  }

  sessionStorage.removeItem("oneLoginState");

  try {
    const user = await loginWithOneLoginRepository(code);
    const auth = {
      ...user.Auth!,
      UserId: user.UserId,
      Username: user.Username,
      FullName: user.FullName,
      Email: user.Email,
      ImageUrl: user.ImageUrl,
    };

    return { auth, user };
  } catch (error: any) {
    throw new Error("Error en la autenticación con OneLogin");
  }
}
