import { IPayDebtRequest, IPayDebtResponse } from "../../../../domain/models/finance/debt/ModuleModel";
import { payDebtRepository } from "../../../../infraestructure/repositories/finance/debt/ModuleRepository";

export const payDebt = async ({ id, payment_amount }: IPayDebtRequest): Promise<IPayDebtResponse> => {
  try {
    return await payDebtRepository({ id, payment_amount });
  } catch (error) {
    console.error("Error al registrar el pago de deuda:", error);
    throw error;
  }
};

