import { jwtDecode } from "jwt-decode";
import { loginRepository } from "../../../infraestructure/repositories/AuthRepository";
import { AuthModel, UserModel } from "../../../app/components/auth";
import { AxiosResponse } from "axios";

export async function login(
  username: string,
  password: string,
): Promise<UserModel> {
  try {
    const response: AxiosResponse<AuthModel > = await loginRepository(username, password);
    const auth = response.data?.data;
    const decoded: any = jwtDecode(auth.Jwt);
    
    // Extraer el rol del JWT
    let roleId: number | undefined = undefined;
    if (decoded._roles && Array.isArray(decoded._roles) && decoded._roles.length > 0) {
      roleId = decoded._roles[0];
    } else if (decoded.roleId || decoded.role_id || decoded.RoleId || decoded.roleIds) {
      const role = decoded.roleId || decoded.role_id || decoded.RoleId || decoded.roleIds;
      roleId = Array.isArray(role) && role.length > 0 ? role[0] : (typeof role === 'number' ? role : parseInt(role));
    }
    
    console.log(decoded,"decoded");
    console.log(auth,"auth");
    console.log("roleId extraído:", roleId);
    
    return {
      UserId: auth.UserId!,
      Username: auth.Username!,
      FullName: auth.FullName || "",
      Email: auth.Email || "",
      Auth: { Jwt: auth.Jwt },
      ImageUrl: auth.ImageUrl || "",
      roleId: roleId, // Guardar el rol en el objeto UserModel
    };
  } catch (error) {
    throw new Error("Error de autenticación");
  }
}
