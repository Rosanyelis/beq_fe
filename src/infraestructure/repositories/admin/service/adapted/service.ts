import { ICreateModuleRequest, ICreateModuleRequestMultipleProducts, IUpdateModuleRequest } from "../../../../../domain/models/admin/service/ModuleModel";

export const serviceAdapter = (service: ICreateModuleRequest | IUpdateModuleRequest): ICreateModuleRequestMultipleProducts => {
  return {
    name: service.name,
    description: service.description,
    price: Number(service.price),
    duration_minutes: service.duration_minutes ? Number(service.duration_minutes) : undefined,
    category: service.category,
    status: Number(service.status),
    multiple_products: service.multiple_products.join(",") || "",
  };
};
