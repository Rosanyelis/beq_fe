import axios from "axios";
import {
  ICreateModuleRequest,
  ICreateModuleResponse,
  IDeleteModuleRequest,
  IDeleteModuleResponse,
  IDisableByIdRequest,
  IDisableByIdResponse,
  IGetClientAccountResponse,
  IGetModuleByIdRequest,
  IGetModuleByIdResponse,
  IListModuleQueryRequest,
  IListModuleQueryResponse,
  IUpdateModuleRequest,
  IUpdateModuleResponse,
  IToggleVipResponse
} from "../../../../domain/models/admin/client/ModuleModel";
import { IModuleRepository } from "../../../../domain/repositories/admin/client/IModuleRepository";
import { clientAdapter } from "./adapted/client";
import { URLS } from "./urls";

// Servicio para crear un cliente
const createRepository: IModuleRepository["create"] = async ({
  payload,
}: {
  payload: ICreateModuleRequest;
}): Promise<ICreateModuleResponse> => {
  const response = await axios.post(`${URLS.CREATE}`, clientAdapter(payload));
  return response.data.data;
};

// Servicio para obtener un cliente por su ID
const getByIdRepository: IModuleRepository["getById"] = async ({
  id,
}: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  const response = await axios.get(`${URLS.GET_BY_ID}/${id}`);
  return response.data.data;
};

// Servicio para obtener todos los clientes con paginación
const getAllRepository: IModuleRepository["getAll"] = async ({
  query,
}: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  const response = await axios.get(`${URLS.GET_ALL}?${query}`);
  const data = response.data.data;
  // Adaptar la respuesta para usar totalCount en lugar de total (compatibilidad con el frontend)
  return {
    data: data.data || [],
    total: data.total || 0,
    page: data.page || 1,
    pageSize: data.pageSize || 10,
    totalPages: data.totalPages || 0,
    totalCount: data.total || 0, // Mantener compatibilidad
  };
};

// Servicio para actualizar un cliente
const updateRepository: IModuleRepository["update"] = async (
  { payload }: { payload: IUpdateModuleRequest }
): Promise<IUpdateModuleResponse> => {
  const response = await axios.put(`${URLS.UPDATE}/${payload.id}`, clientAdapter(payload as IUpdateModuleRequest));
  return response.data.data;
};

// Servicio para eliminar clientes por array de ids
const deleteRepository: IModuleRepository["delete"] = async ({
  ids,
}: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  const response = await axios.put(`${URLS.BATCH_DISABLE}`, { ids });
  return response.data;
};

// Servicio para alternar estado de un cliente (toggle)
const disableByIdRepository: IModuleRepository["disableById"] = async ({
  id,
}: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  const response = await axios.put(`${URLS.TOGGLE}/${id}`);
  return response.data.data;
};

// Servicio para obtener cuenta del cliente autenticado
const getClientAccountRepository = async (): Promise<IGetClientAccountResponse> => {
  const response = await axios.get(`${URLS.GET_CLIENT_ACCOUNT}`);
  return response.data.data;
};

// Servicio para alternar estado VIP de un cliente
const disableVIPByIdRepository: IModuleRepository["disableVIPById"] = async ({
  id,
}: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  const response = await axios.put(`${URLS.TOGGLE_VIP}/${id}`);
  return response.data.data;
};

export {
  createRepository,
  deleteRepository,
  disableByIdRepository,
  getAllRepository,
  getByIdRepository,
  getClientAccountRepository,
  updateRepository,
  disableVIPByIdRepository
};
