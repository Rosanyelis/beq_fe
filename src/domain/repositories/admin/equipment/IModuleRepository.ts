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
} from "../../../models/admin/equipment/ModuleModel";

// Repositorio de equipos
export interface IModuleRepository {
  getAll({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse>;
  getById({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse>;
  create({ payload }: { payload: ICreateModuleRequest }): Promise<ICreateModuleResponse>;
  update({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse>;
  delete({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse>;
  disableById({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse>;
}


