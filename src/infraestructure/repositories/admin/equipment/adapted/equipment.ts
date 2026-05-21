import { ICreateModuleRequest, IUpdateModuleRequest } from "../../../../../domain/models/admin/equipment/ModuleModel";

export const equipmentAdapter = (
  payload: ICreateModuleRequest | IUpdateModuleRequest
) => {
  const body: Record<string, unknown> = {};

  if ("id" in payload && payload.id !== undefined) body.id = payload.id;
  if (payload.equipment_type_id !== undefined) body.equipment_type_id = payload.equipment_type_id;
  if (payload.brand_id !== undefined) body.brand_id = payload.brand_id;
  if (payload.client_id !== undefined) body.client_id = payload.client_id;
  if (payload.serial_code !== undefined) body.serial_code = payload.serial_code;
  if (payload.status !== undefined) body.status = payload.status;
  if (payload.model_id !== undefined) body.model_id = payload.model_id;

  return body;
};


