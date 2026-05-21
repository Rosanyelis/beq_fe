import axios from "axios";
import { jwtDecode } from "jwt-decode";
import {
  AuthModel,
  changePasswordResponse,
  OneLoginResponse,
  PasswordResetResponse,
  UserModel,
  ValidateTokenResponse,
} from "../../domain/models/auth/AuthModel";
import { IAuthRepository } from "../../domain/repositories/auth/IAuthRepository";

const API_URL = import.meta.env.VITE_APP_API_URL;

export const LOGIN_URL = `${API_URL}/signin`;
export const REQUEST_RESET_PASSWORD_URL = `${API_URL}/password-reset-request`;
export const VALIDATE_TOKEN_URL = `${API_URL}/password-reset/validate-token`;
export const CHANGE_PASSWORD_URL = `${API_URL}/password-reset`;
export const CHANGE_PASSWORD_WITH_OLD_URL = `${API_URL}/user/change/password`;
export const ONELOGIN_URL = `${API_URL}/onelogin/full`;
// Recovery (no auth)
const RECOVERY_BASE_URL = `${API_URL}/recovery`;

export const loginRepository: IAuthRepository["login"] = (username: string, password: string) => {
  return axios.post<AuthModel>(LOGIN_URL, {
    email: username,
    password,
  });
};

export const requestPasswordRepository: IAuthRepository["requestPasswordReset"] = (type: string, value: string) => {
  return axios.post<PasswordResetResponse>(REQUEST_RESET_PASSWORD_URL, {
    Reset: {
      Type: type,
      Value: value,
    },
  });
};

export const validateResetTokenRepository: IAuthRepository["validateResetToken"] = (jwt: string) => {
  return axios.post<ValidateTokenResponse>(VALIDATE_TOKEN_URL, {
    Reset: {
      ResetJwt: jwt,
    },
  });
};

export const changePasswordRepository: IAuthRepository["changePassword"] = (newPassword: string, resetJwt: string) => {
  return axios.put<changePasswordResponse>(CHANGE_PASSWORD_URL, {
    Reset: {
      NewPassword: newPassword,
      ResetJwt: resetJwt,
    },
  });
};

export const changePasswordWithOldRepository = (oldPassword: string, newPassword: string) => {
  return axios.patch(
    CHANGE_PASSWORD_WITH_OLD_URL,
    {
      oldPassword,
      newPassword,
    },
  );
};

export const loginWithOneLoginRepository: IAuthRepository["loginWithOneLogin"] = async (
  code: string
): Promise<UserModel> => {
  const { data } = await axios.post<OneLoginResponse>(ONELOGIN_URL, {
    Login: {
      AuthCode: code,
    },
  });

  // Extraer el rol del JWT
  let roleId: number | undefined = undefined;
  try {
    const decoded: any = jwtDecode(data.Jwt);
    
    if (decoded._roles && Array.isArray(decoded._roles) && decoded._roles.length > 0) {
      roleId = decoded._roles[0];
    } else if (decoded.roleId || decoded.role_id || decoded.RoleId || decoded.roleIds) {
      const role = decoded.roleId || decoded.role_id || decoded.RoleId || decoded.roleIds;
      roleId = Array.isArray(role) && role.length > 0 ? role[0] : (typeof role === 'number' ? role : parseInt(role));
    }
  } catch (error) {
    console.error("Error al decodificar JWT en OneLogin:", error);
  }

  return {
    UserId: data.UserId,
    Username: data.Username,
    Email: data.Email,
    FullName: data.FullName,
    Auth: { Jwt: data.Jwt },
    ImageUrl: "",
    roleId: roleId, // Guardar el rol en el objeto UserModel
  };
};

// No-auth password recovery flow
export const sendRecoveryCodeRepository = (email: string) => {
  return axios.post(`${RECOVERY_BASE_URL}/send-code`, { email });
};

export const verifyRecoveryCodeRepository = (email: string, verificationCode: string) => {
  return axios.post(`${RECOVERY_BASE_URL}/verify-code`, { email, verificationCode });
};

export const resetPasswordWithCodeRepository = (
  email: string,
  password: string,
  verificationCode: string,
) => {
  return axios.post(`${RECOVERY_BASE_URL}/user-account`, {
    email,
    password,
    verificationCode,
  });
};

// Server should return AuthModel
// export function register(
//   email: string,
//   firstname: string,
//   lastname: string,
//   password: string,
//   password_confirmation: string
// ) {
//   return axios.post(REGISTER_URL, {
//     email,
//     first_name: firstname,
//     last_name: lastname,
//     password,
//     password_confirmation,
//   });
// }

// export function getUserByToken(token: string) {
//   return axios.post<UserModel>(GET_USER_BY_ACCESSTOKEN_URL, {
//     Jwt: token,
//   });
// }
