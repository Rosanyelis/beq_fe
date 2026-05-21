import {
  ICreateModuleRequest,
  ICreateModuleResponse,
  IDeleteModuleRequest,
  IDeleteModuleResponse,
  IDisableByIdRequest,
  IDisableByIdResponse,
  IGetModuleByIdRequest,
  IGetModuleByIdResponse,
  IListModuleQueryRequest,
  IListModuleQueryResponse,
  IUpdateModuleRequest,
  IUpdateModuleResponse,
  IGetDebtSummaryRequest,
  IGetDebtSummaryResponse,
  IPayDebtRequest,
  IPayDebtResponse,
} from "../../../models/finance/debt/ModuleModel";

// Repositorio de deudas usando las interfaces correctas
export interface IModuleRepository {
  // Devuelve una respuesta con lista de deudas
  getAll({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse>;

  // Devuelve una deuda por su id
  getById({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse>;

  // Crea una deuda
  create({ payload }: { payload: ICreateModuleRequest }): Promise<ICreateModuleResponse>;

  // Actualiza una deuda
  update({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse>;

  // Elimina una deuda
  delete({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse>;

  // Desactiva una deuda por su ID
  disableById({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse>;

  // Obtiene el resumen de deudas
  getSummary({ startDate, endDate }: IGetDebtSummaryRequest): Promise<IGetDebtSummaryResponse[]>;

  // Registra un pago de deuda
  payDebt({ id, payment_amount }: IPayDebtRequest): Promise<IPayDebtResponse>;
}

