import { ICreateModuleRequest, IUpdateModuleRequest } from "../../../../../domain/models/admin/supplier/ModuleModel";

export const supplierAdapter = (supplier: ICreateModuleRequest | IUpdateModuleRequest): ICreateModuleRequest | IUpdateModuleRequest => {
  // Convertir district_ids y product_ids de string[] a number[]
  const districtIds = supplier.district_ids 
    ? (Array.isArray(supplier.district_ids) 
        ? supplier.district_ids.map(id => typeof id === 'string' ? Number(id) : id).filter(id => !isNaN(id))
        : [])
    : undefined;
  
  const productIds = supplier.product_ids 
    ? (Array.isArray(supplier.product_ids) 
        ? supplier.product_ids.map(id => typeof id === 'string' ? Number(id) : id).filter(id => !isNaN(id))
        : [])
    : undefined;

  return {
    name: supplier.name,
    lastnames: supplier.lastnames,
    document_type: Number(supplier.document_type),
    document_number: supplier.document_number?.toString(),
    phone: supplier.phone?.toString(),
    email: supplier.email,
    address: supplier.address,
    district_ids: districtIds && districtIds.length > 0 ? districtIds : undefined,
    product_ids: productIds && productIds.length > 0 ? productIds : undefined,
    is_credit: supplier.is_credit ?? false,
    dispatch_time: supplier.dispatch_time,
    status: supplier.status !== undefined ? Boolean(supplier.status) : true,
  };
};
