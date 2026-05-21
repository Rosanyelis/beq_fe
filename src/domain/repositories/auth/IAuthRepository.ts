import { AxiosResponse } from "axios";
import {
  AuthModel,
  changePasswordResponse,
  PasswordResetResponse,
  UserModel,
  ValidateTokenResponse,
} from "../../models/auth/AuthModel";

export interface IAuthRepository {
  login(username: string, password: string): Promise<AxiosResponse<AuthModel>>;

  requestPasswordReset(
    type: string,
    value: string
  ): Promise<AxiosResponse<PasswordResetResponse>>;

  validateResetToken(
    jwt: string
  ): Promise<AxiosResponse<ValidateTokenResponse>>;

  changePassword(
    newPassword: string,
    resetJwt: string
  ): Promise<AxiosResponse<changePasswordResponse>>;

  loginWithOneLogin(code: string): Promise<UserModel>;
}
