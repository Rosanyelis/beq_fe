import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  IModule,
  IListItem,
} from "../../../../../domain/models/finance/debt/ModuleModel";

export const debtAdapter = (
  debt: ICreateModuleRequest | IUpdateModuleRequest
): ICreateModuleRequest | IUpdateModuleRequest => {
  return {
    type: debt.type,
    total_amount: Number(debt.total_amount),
    paid_amount: debt.paid_amount !== undefined ? Number(debt.paid_amount) : undefined,
    description: debt.description || undefined,
    related_id: debt.related_id || undefined,
    related_type: debt.related_type || undefined,
    due_date: debt.due_date || undefined,
    payment_date: debt.payment_date || undefined,
    reference: debt.reference || undefined,
  };
};

// Adaptador para convertir los datos recibidos del backend
export const debtResponseAdapter = (debt: any): IModule | IListItem => {
  return {
    ...debt,
    total_amount: typeof debt.total_amount === "string" ? parseFloat(debt.total_amount) : (debt.total_amount || 0),
    paid_amount: typeof debt.paid_amount === "string" ? parseFloat(debt.paid_amount) : (debt.paid_amount || 0),
    remaining_amount: typeof debt.remaining_amount === "string" ? parseFloat(debt.remaining_amount) : (debt.remaining_amount || 0),
    is_deleted: debt.is_deleted === 1 || debt.is_deleted === true,
    created_date: debt.created_date ? new Date(debt.created_date) : new Date(),
    updated_date: debt.updated_date ? new Date(debt.updated_date) : undefined,
  };
};

