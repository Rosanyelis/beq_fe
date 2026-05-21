/* eslint-disable @typescript-eslint/no-explicit-any */
import { AuthModel, UserModel } from "../../../domain/models/auth/AuthModel";
import { jwtDecode, JwtPayload } from "jwt-decode";

const AUTH_LOCAL_STORAGE_KEY = "kt-auth-react-v";
const USER_LOCAL_STORAGE_KEY = "kt-user-react-v";

const getAuth = (): AuthModel | undefined => {
  // Verifica si estamos en el cliente (evita errores en SSR)
  if (typeof window === "undefined") return;

  const lsValue = localStorage.getItem(AUTH_LOCAL_STORAGE_KEY);
  if (!lsValue) return;

  try {
    const auth: AuthModel = JSON.parse(lsValue) as AuthModel;

    // 1. Verifica si el JWT existe
    if (!auth.Jwt) {
      console.error("El token JWT no está presente en la data");
      return;
    }

    // 2. (Opcional) Verifica si el JWT es válido y no ha expirado
    try {
      const decoded = jwtDecode<JwtPayload>(auth.Jwt);
      if (decoded.exp && decoded.exp * 1000 < Date.now()) {
        console.error("El JWT ha expirado");
        return;
      }
    } catch (error) {
      console.error("JWT inválido:", error);
      return;
    }

    return auth;
  } catch (error) {
    console.error("Error al parsear la data de autenticación:", error);
    localStorage.removeItem(AUTH_LOCAL_STORAGE_KEY); // Limpia data corrupta
    return;
  }
};

const setAuth = (auth: AuthModel) => {
  if (!localStorage) {
    return;
  }

  try {
    const lsValue = JSON.stringify(auth);
    localStorage.setItem(AUTH_LOCAL_STORAGE_KEY, lsValue);
  } catch (error) {
    console.error("AUTH LOCAL STORAGE SAVE ERROR", error);
  }
};

const removeAuth = () => {
  if (!localStorage) {
    return;
  }

  try {
    localStorage.removeItem(AUTH_LOCAL_STORAGE_KEY);
  } catch (error) {
    console.error("AUTH LOCAL STORAGE REMOVE ERROR", error);
  }
};

const getUser = (): UserModel | undefined => {
  // Verifica si estamos en el cliente (evita errores en SSR)
  if (typeof window === "undefined") return;

  const lsValue = localStorage.getItem(USER_LOCAL_STORAGE_KEY);
  if (!lsValue) return;

  try {
    const user: UserModel = JSON.parse(lsValue) as UserModel;
    return user;
  } catch (error) {
    console.error("Error al parsear la data del usuario:", error);
    localStorage.removeItem(USER_LOCAL_STORAGE_KEY); // Limpia data corrupta
    return;
  }
};

const setUser = (user: UserModel) => {
  if (!localStorage) {
    return;
  }

  try {
    const lsValue = JSON.stringify(user);
    localStorage.setItem(USER_LOCAL_STORAGE_KEY, lsValue);
  } catch (error) {
    console.error("USER LOCAL STORAGE SAVE ERROR", error);
  }
};

const removeUser = () => {
  if (!localStorage) {
    return;
  }

  try {
    localStorage.removeItem(USER_LOCAL_STORAGE_KEY);
  } catch (error) {
    console.error("USER LOCAL STORAGE REMOVE ERROR", error);
  }
};

export { getAuth, setAuth, removeAuth, getUser, setUser, removeUser, AUTH_LOCAL_STORAGE_KEY, USER_LOCAL_STORAGE_KEY };
