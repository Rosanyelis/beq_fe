import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  IModule,
  IListItem,
} from "../../../../../domain/models/finance/transaction/ModuleModel";

export const transactionAdapter = (
  transaction: ICreateModuleRequest | IUpdateModuleRequest
): ICreateModuleRequest | IUpdateModuleRequest => {
  return {
    type: transaction.type,
    category: transaction.category,
    amount: Number(transaction.amount),
    date: transaction.date,
    description: transaction.description || undefined,
    reference: transaction.reference || undefined,
    payment_method: transaction.payment_method || undefined,
    related_id: transaction.related_id || undefined,
    related_type: transaction.related_type || undefined,
  };
};

// Adaptador para convertir los datos recibidos del backend
export const transactionResponseAdapter = (transaction: any): IModule | IListItem => {
  return {
    ...transaction,
    amount: typeof transaction.amount === "string" ? parseFloat(transaction.amount) : (transaction.amount || 0),
    is_deleted: transaction.is_deleted === 1 || transaction.is_deleted === true,
    created_date: transaction.created_date ? new Date(transaction.created_date) : new Date(),
    updated_date: transaction.updated_date ? new Date(transaction.updated_date) : undefined,
  };
};

