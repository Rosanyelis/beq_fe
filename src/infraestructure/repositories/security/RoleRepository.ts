import {
  Role,
  RolePayload,
  RolesQueryResponse,
} from "../../../domain/models/security/roleModel";
import axios from "axios";
import { ID } from "../../../_metronic/helpers";
import { IRoleRepository } from "../../../domain/repositories/security/IRoleRepository";

const API_URL = import.meta.env.VITE_APP_API_URL;
const GET_ROLES_URL = `${API_URL}/role/list`;

export const getRolesRepository: IRoleRepository["getRoles"] = async (
  query: string
): Promise<RolesQueryResponse> => {
  const response = await axios.get(`${GET_ROLES_URL}?${query}`);
  return response.data;
};

export const getRoleByIdRepository: IRoleRepository["getRoleById"] = async (
  id: ID
): Promise<Role | undefined> => {
  const response = await axios.get(`${GET_ROLES_URL}/${id}`);
  return response.data;
};

export const createRoleRepository: IRoleRepository["createRole"] = async (
  role: RolePayload
): Promise<Role | undefined> => {
  const response = await axios.post(GET_ROLES_URL, role);
  const response_1 = response.data;
  return response_1.data;
};

export const updateRoleRepository: IRoleRepository["updateRole"] = async (
  role: RolePayload
): Promise<Role | undefined> => {
  const response = await axios.put(`${GET_ROLES_URL}`, role);
  const response_1 = response.data;
  return response_1.data;
};

export const deleteRoleRepository: IRoleRepository["deleteRole"] = async (
  userId: ID
): Promise<void> => {
  await axios.delete(`${GET_ROLES_URL}/${userId}`);
};

export const deleteSelectedRolesRepository: IRoleRepository["deleteSelectedRoles"] =
  async (userIds: Array<ID>): Promise<void> => {
    const requests = userIds.map((id) =>
      axios.delete(`${GET_ROLES_URL}/${id}`)
    );
    await axios.all(requests);
  };
