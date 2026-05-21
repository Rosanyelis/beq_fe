import axios from "axios";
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
  IUpdateModuleResponse
} from "../../../../domain/models/admin/variableUnifere/ModuleModel";
import { URLS } from "./urls";

// Servicio para crear un registro de variableUnifere
const createRepository = async ({
  payload,
}: {
  payload: ICreateModuleRequest;
}): Promise<ICreateModuleResponse> => {
  const response = await axios.post(`${URLS.CREATE}`, payload);
  return response.data;
};

// Servicio para obtener un registro por su ID
const getByIdRepository = async ({
  id,
  table_name,
}: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  const response = await axios.get(`${URLS.GET_BY_ID}/${id}?table_name=${table_name}`);
  // La API retorna { success, data: IModule, code, message }
  return response.data;
};

// Servicio para obtener todos los registros con paginación
const getAllRepository = async ({
  query,
}: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  const response = await axios.get(`${URLS.GET_ALL}?${query}`);
  // La API retorna { success, data: { data: [], total, page, pageSize, totalPages }, code, message }
  const apiData = response.data.data;
  return {
    data: apiData.data || [],
    totalCount: apiData.total || 0,
    page: apiData.page || 1,
    pageSize: apiData.pageSize || 10,
    totalPages: apiData.totalPages,
  };
};

// Servicio para actualizar un registro
const updateRepository = async (
  { payload }: { payload: IUpdateModuleRequest }
): Promise<IUpdateModuleResponse> => {
  const response = await axios.put(`${URLS.UPDATE}/${payload.id}`, payload);
  return response.data;
};

// Servicio para eliminar registros por array de ids (no disponible en la API actual)
const deleteRepository = async ({
  ids,
  tableName,
}: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  // La API no tiene endpoint de eliminación por batch, se puede implementar con múltiples llamadas toggle
  
  const response = await axios.put(`${URLS.DELETE}`, {  ids, table_name:tableName });
  return response.data;
};

// Servicio para alternar estado (habilitar/deshabilitar) de un registro por su ID
const disableByIdRepository = async ({
  id,
  table_name,
}: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  const response = await axios.put(`${URLS.TOGGLE}/${id}/toggle?table_name=${table_name}`);
  return response.data;
};

export {
  createRepository,
  deleteRepository,
  disableByIdRepository,
  getAllRepository,
  getByIdRepository,
  updateRepository,
};
