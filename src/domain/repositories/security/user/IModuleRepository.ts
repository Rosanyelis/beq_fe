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
} from "../../../models/security/user/userModel";

// Repositorio de modulos usando las interfaces correctas
export interface IModuleRepository {
  // Devuelve una respuesta con lista de modulos
  getAll({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse>;

  // Devuelve un modulo por su id
  getById( { id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse>;

  // Crea un modulo
  create({ payload }: { payload: ICreateModuleRequest }): Promise<ICreateModuleResponse>;

  // Actualiza un modulo
  update({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse>;

  // Elimina un modulo
  delete({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse>;

  // Desactiva un modulo por su ID
  disableById({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse>;
}
