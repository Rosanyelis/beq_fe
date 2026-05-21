import { ID } from "../../../_metronic/helpers";
import {
  MenuItem,
  Profile,
  ProfilePayload,
  ProfileQueryResponse,
} from "../../models/security/profileModel";

export interface IProfileRepository {
  getProfile(query: string): Promise<ProfileQueryResponse>;
  getProfileById(id: ID): Promise<Profile | undefined>;
  createProfile(profile: ProfilePayload): Promise<Profile | undefined>;
  updateProfile(profile: ProfilePayload): Promise<Profile | undefined>;
  deleteProfile(profileID: ID): Promise<void>;
  deleteSelectedProfiles(profileIds: Array<ID>): Promise<void>;
  getMenuItems(): Promise<MenuItem[]>;
}
