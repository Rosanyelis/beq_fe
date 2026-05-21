import {
  ICreateModuleRequest,
  ICreateModuleResponse,
  IDeleteModuleRequest,
  IDeleteModuleResponse,
  IDisableByIdRequest,
  IDisableByIdResponse,
  IGetModuleByIdRequest,
  IGetModuleByIdResponse,
  IGetServiceAccountResponse,
  IListModuleQueryRequest,
  IListModuleQueryResponse,
  IUpdateModuleRequest,
  IUpdateModuleResponse
} from "../../../models/admin/service/ModuleModel";

// Repositorio de servicios usando las interfaces correctas
export interface IModuleRepository {
  // Devuelve una respuesta con lista de servicios
  getAll({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse>;

  // Devuelve un servicio por su id
  getById( { id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse>;

  // Crea un servicio
  create({ payload }: { payload: ICreateModuleRequest }): Promise<ICreateModuleResponse>;

  // Actualiza un servicio
  update({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse>;

  // Elimina un servicio
  delete({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse>;

  // Desactiva un servicio por su ID
  disableById({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse>;

  // Obtiene la cuenta del servicio autenticado
  getServiceAccount(): Promise<IGetServiceAccountResponse>;

  // Obtiene todos los servicios por hoja de servicio
  getAllByServiceSheet({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse>;
}
