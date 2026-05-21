import axios from "axios";
import { ID } from "../../../_metronic/helpers";
import {
  ProfileQueryResponse,
  Profile,
  MenuItem,
  ProfilePayload,
} from "../../../domain/models/security/profileModel";
import { IProfileRepository } from "../../../domain/repositories/security/IProfileRepository";

const API_URL = import.meta.env.VITE_APP_HOMOLOGACION_API_URL;
const GET_PROFILE_URL = `${API_URL}/profiles`;

const getProfileRepository: IProfileRepository["getProfile"] = async (
  query: string
): Promise<ProfileQueryResponse> => {
  const d = await axios.get(`${GET_PROFILE_URL}?${query}`);
  return d.data;
};

const getProfileByIdRepository: IProfileRepository["getProfileById"] = async (
  id: ID
): Promise<Profile | undefined> => {
  const response = await axios.get(`${GET_PROFILE_URL}/${id}`);
  return response.data;
};

const createProfileRepository: IProfileRepository["createProfile"] = async (
  profile: ProfilePayload
): Promise<Profile | undefined> => {
  const response = await axios.post(GET_PROFILE_URL, profile);
  const response_1 = response.data;
  return response_1.data;
};

const updateProfileRepository: IProfileRepository["updateProfile"] = async (
  profile: ProfilePayload
): Promise<Profile | undefined> => {
  const response = await axios.put(`${GET_PROFILE_URL}`, profile);
  const response_1 = response.data;
  return response_1.data;
};

const deleteProfileRepository: IProfileRepository["deleteProfile"] = async (
  profileID: ID
): Promise<void> => {
  await axios.delete(`${GET_PROFILE_URL}/${profileID}`);
};

const deleteSelectedProfilesRepository: IProfileRepository["deleteSelectedProfiles"] =
  async (profileIds: Array<ID>): Promise<void> => {
    const requests = profileIds.map((id) =>
      axios.delete(`${GET_PROFILE_URL}/${id}`)
    );
    await axios.all(requests);
  };

const getMenuItemsRepository: IProfileRepository["getMenuItems"] =
  async (): Promise<MenuItem[]> => {
    const response = await axios.get(`${API_URL}/navigation-items`);
    return response.data;
  };

export {
  getProfileRepository,
  getProfileByIdRepository,
  createProfileRepository,
  updateProfileRepository,
  deleteProfileRepository,
  deleteSelectedProfilesRepository,
  getMenuItemsRepository,
};
