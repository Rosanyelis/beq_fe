import { ICreateModuleRequest, IUpdateModuleRequest } from "../../../../../domain/models/security/user/userModel";

export const userAdapter = (user: ICreateModuleRequest | IUpdateModuleRequest): ICreateModuleRequest | IUpdateModuleRequest => {
  return {
    name: user.name,
    paternal_lastname: user.paternal_lastname!,
    maternal_lastname: user.maternal_lastname,
    document_type: Number(user.document_type),
    document_number: user.document_number?.toString(),
    date_of_birth: user.date_of_birth,
    phone_number: user.phone_number?.toString(),
    direction: user.direction,
    email: user.email,
    status: Number(user.status),
    roleIds: Number(user.roleIds),
    gender: Number(user.gender),
  };
};
