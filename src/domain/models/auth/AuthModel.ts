import { object, string } from "yup";

export interface AuthModel {
  Jwt: string;
  RefreshToken?: string;
  UserId?: number;
  Username?: string;
  FullName?: string;
  Email?: string;
  ImageUrl?: string;
  data?: any; // modificacion para usar la nueva api TODO: acomodar la interfaz
}

export interface UserModel {
  UserId: number;
  Username: string;
  FullName: string;
  Email: string;
  Auth?: AuthModel;
  ImageUrl: string;
  roleId?: number; // Rol del usuario extraído del JWT
}

export interface PasswordResetResponse {
  Message: string;
  Jwt: string;
}

export interface ValidateTokenResponse {
  IsValid: boolean;
}

export interface changePasswordResponse {
  message: string;
}

export interface OneLoginResponse extends Omit<UserModel, "Auth"> {
  Jwt: string;
}

export const loginSchema = object().shape({
  username: string()
    .min(3, "Minimum 3 symbols")
    .max(50, "Maximum 50 symbols")
    .required("Usuario es requerido"),
  password: string()
    .min(3, "Minimum 3 symbols")
    .max(50, "Maximum 50 symbols")
    .required("Contraseña es requerido."),
});

export const initialValues = {
  username: "",
  password: "",
};
