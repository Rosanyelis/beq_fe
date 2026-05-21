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
  IGetTotalFundsResponse,
} from "../../../models/finance/fund/ModuleModel";

// Repositorio de fondos usando las interfaces correctas
export interface IModuleRepository {
  // Devuelve una respuesta con lista de fondos
  getAll({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse>;

  // Devuelve un fondo por su id
  getById({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse>;

  // Crea un fondo
  create({ payload }: { payload: ICreateModuleRequest }): Promise<ICreateModuleResponse>;

  // Actualiza un fondo
  update({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse>;

  // Elimina un fondo
  delete({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse>;

  // Desactiva un fondo por su ID
  disableById({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse>;

  // Obtiene el total de fondos
  getTotalFunds(): Promise<IGetTotalFundsResponse>;
}

