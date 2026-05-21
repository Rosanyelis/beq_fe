import { ID } from "../../../_metronic/helpers";
import {
  Role,
  RolePayload,
  RolesQueryResponse,
} from "../../../domain/models/security/roleModel";

export interface IRoleRepository {
  getRoles(query: string): Promise<RolesQueryResponse>;
  getRoleById(id: ID): Promise<Role | undefined>;
  createRole(rol: RolePayload): Promise<Role | undefined>;
  updateRole(rol: RolePayload): Promise<Role | undefined>;
  deleteRole(userId: ID): Promise<void>;
  deleteSelectedRoles(userIds: Array<ID>): Promise<void>;
}
