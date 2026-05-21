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
  IGetServiceAccountResponse,
  IListModuleQueryRequest,
  IListModuleQueryResponse,
  IUpdateModuleRequest,
  IUpdateModuleResponse,
} from "../../../../domain/models/admin/service/ModuleModel";
import { IModuleRepository } from "../../../../domain/repositories/admin/service/IModuleRepository";
import { serviceAdapter } from "./adapted/service";
import { URLS } from "./urls";

// Servicio para crear un servicio
const createRepository: IModuleRepository["create"] = async ({
  payload,
}: {
  payload: ICreateModuleRequest;
}): Promise<ICreateModuleResponse> => {
  const response = await axios.post(`${URLS.CREATE}`, serviceAdapter(payload));
  return response.data;
};

// Servicio para obtener un servicio por su ID
const getByIdRepository: IModuleRepository["getById"] = async ({
  id,
}: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  const response = await axios.get(`${URLS.GET_BY_ID}/${id}`);
  return response.data.data;
};

// Servicio para obtener todos los servicios con paginación
const getAllRepository: IModuleRepository["getAll"] = async ({
  query,
}: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  const response = await axios.get(`${URLS.GET_ALL}?${query}`);
  return response.data.data;
};

// Servicio para actualizar un servicio
const updateRepository: IModuleRepository["update"] = async ({
  payload,
}: {
  payload: IUpdateModuleRequest;
}): Promise<IUpdateModuleResponse> => {
  const response = await axios.put(
    `${URLS.UPDATE}/${payload.id}`,
    serviceAdapter(payload as IUpdateModuleRequest)
  );
  return response.data;
};

// Servicio para eliminar servicios por array de ids
const deleteRepository: IModuleRepository["delete"] = async ({
  ids,
}: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  const response = await axios.put(`${URLS.DISABLE_BATCH}`, { ids });
  return response.data;
};

// Servicio para desactivar un servicio por su ID
const disableByIdRepository: IModuleRepository["disableById"] = async ({
  id,
}: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  const response = await axios.put(`${URLS.DISABLE}/${id}`);
  return response.data;
};

// Servicio para obtener cuenta del servicio autenticado
const getServiceAccountRepository =
  async (): Promise<IGetServiceAccountResponse> => {
    const response = await axios.get(`${URLS.GET_SERVICE_ACCOUNT}`);
    return response.data.data;
  };

// Servicio para obtener todos los servicios por hoja de servicio
const getAllByServiceSheetRepository: IModuleRepository["getAllByServiceSheet"] =
  async ({
    query,
  }: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
    const response = await axios.get(
      `${URLS.GET_ALL_BY_SERVICE_SHEET}?${query}`
    );
    return response.data.data;
  };

export {
  createRepository,
  deleteRepository,
  disableByIdRepository,
  getAllRepository,
  getByIdRepository,
  getServiceAccountRepository,
  updateRepository,
  getAllByServiceSheetRepository,
};
