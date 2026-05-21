import { ICreateModuleRequest, IUpdateModuleRequest } from "../../../../../domain/models/admin/client/ModuleModel";

export const clientAdapter = (client: ICreateModuleRequest | IUpdateModuleRequest): ICreateModuleRequest | IUpdateModuleRequest => {
  // Función helper para convertir valores a number o null
  const toNumberOrNull = (value: any): number | null | undefined => {
    if (value === undefined) return undefined;
    if (value === null || value === "" || value === 0) return null;
    const num = Number(value);
    return isNaN(num) ? null : num;
  };

  return {
    name: client.name || undefined,
    lastnames: client.lastnames || undefined,
    document_type: Number(client.document_type),
    document_number: client.document_number?.toString(),
    phone: client.phone?.toString() || undefined,
    email: client.email || undefined,
    status: client.status !== undefined ? Boolean(client.status) : undefined,
    is_vip: client.is_vip !== undefined ? Boolean(client.is_vip) : undefined,
    is_lead: client.is_lead !== undefined ? Boolean(client.is_lead) : undefined,
    is_third_party: client.is_third_party !== undefined ? Boolean(client.is_third_party) : undefined,
    sector_id: toNumberOrNull(client.sector_id),
    source_id: toNumberOrNull(client.source_id),
  };
};
