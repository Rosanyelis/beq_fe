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
} from "../../../models/admin/inventory/ModuleModel";

// Repositorio de inventarios usando las interfaces correctas
export interface IModuleRepository {
  // Devuelve una respuesta con lista de clientes
  getAll({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse>;

  // Devuelve un cliente por su id
  getById( { id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse>;

  // Crea un cliente
  create({ payload }: { payload: ICreateModuleRequest }): Promise<ICreateModuleResponse>;

  // Actualiza un cliente
  update({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse>;

  // Elimina un cliente
  delete({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse>;

  // Desactiva un cliente por su ID
  disableById({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse>;

  // Exporta un reporte de inventario
  exportReport({ query }: any): Promise<any>;
}