import { ID, Response } from "../../../_metronic/helpers";

export type Profile = {
  Id: ID;
  Name: string;
  IsActive: boolean;
  ImageAttachmentId?: null;
  ImageAttachmentUrl?: string;
  CreatedAt: string;
  CreatedByName: string;
  LastModified: string;
  LastModifiedByName: string;
  NavigationItemIds: Array<number>;
  // NavigationItemIds
};

export type ProfileQueryResponse = Response<Array<Profile>>;

export interface IProfileCreate {
  Profile: {
    Id: ID;
    Name: string;
    IsActive: boolean;
    NavigationItemIds: Array<number>;
    CreatedAt: string;
    CreatedByName: string;
    LastModified: string;
    LastModifiedByName: string;
  };
}

export const profileCreateInitValue: IProfileCreate = {
  Profile: {
    Id: undefined,
    Name: "",
    IsActive: true,
    NavigationItemIds: [],
    CreatedAt: "",
    CreatedByName: "",
    LastModified: "",
    LastModifiedByName: "",
  },
};

export interface MenuItem {
  Id: number;
  Name: string;
  Route: string;
  Icon: string;
  ParentId: number | null;
  OrderIndex: number;
  Level: number;
  Children: MenuItem[];
}

export interface MenuResponse {
  items: MenuItem[];
}

export interface ProfilePayload {
  Profile: Profile;
}
