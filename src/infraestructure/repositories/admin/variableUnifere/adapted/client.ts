import { ICreateModuleRequest, IUpdateModuleRequest } from "../../../../../domain/models/admin/client/ModuleModel";

export const clientAdapter = (client: ICreateModuleRequest | IUpdateModuleRequest): ICreateModuleRequest | IUpdateModuleRequest => {
  return {
    name: client.name,
    lastnames: client.lastnames,
    document_type: Number(client.document_type),
    document_number: client.document_number?.toString(),
    phone: client.phone?.toString(),
    email: client.email,
    status: client.status,
    is_vip: client.is_vip,
  };
};
