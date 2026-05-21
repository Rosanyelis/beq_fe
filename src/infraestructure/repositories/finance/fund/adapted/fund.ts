import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  IModule,
  IListItem,
} from "../../../../../domain/models/finance/fund/ModuleModel";

export const fundAdapter = (
  fund: ICreateModuleRequest | IUpdateModuleRequest
): ICreateModuleRequest | IUpdateModuleRequest => {
  return {
    name: fund.name,
    description: fund.description || undefined,
    initial_amount: fund.initial_amount !== undefined ? Number(fund.initial_amount) : undefined,
    current_amount: (fund as IUpdateModuleRequest).current_amount !== undefined 
      ? Number((fund as IUpdateModuleRequest).current_amount) 
      : undefined,
  };
};

// Adaptador para convertir los datos recibidos del backend
export const fundResponseAdapter = (fund: any): IModule | IListItem => {
  return {
    ...fund,
    initial_amount: typeof fund.initial_amount === "string" ? parseFloat(fund.initial_amount) : (fund.initial_amount || 0),
    current_amount: typeof fund.current_amount === "string" ? parseFloat(fund.current_amount) : (fund.current_amount || 0),
    is_deleted: fund.is_deleted === 1 || fund.is_deleted === true,
    created_date: fund.created_date ? new Date(fund.created_date) : new Date(),
    updated_date: fund.updated_date ? new Date(fund.updated_date) : undefined,
  };
};

