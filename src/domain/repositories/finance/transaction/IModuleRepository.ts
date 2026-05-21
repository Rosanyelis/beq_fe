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
  IGetBalanceRequest,
  IGetBalanceResponse,
} from "../../../models/finance/transaction/ModuleModel";

// Repositorio de transacciones usando las interfaces correctas
export interface IModuleRepository {
  // Devuelve una respuesta con lista de transacciones
  getAll({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse>;

  // Devuelve una transacción por su id
  getById({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse>;

  // Crea una transacción
  create({ payload }: { payload: ICreateModuleRequest }): Promise<ICreateModuleResponse>;

  // Actualiza una transacción
  update({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse>;

  // Elimina una transacción
  delete({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse>;

  // Desactiva una transacción por su ID
  disableById({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse>;

  // Obtiene el balance financiero
  getBalance({ startDate, endDate }: IGetBalanceRequest): Promise<IGetBalanceResponse>;
}

