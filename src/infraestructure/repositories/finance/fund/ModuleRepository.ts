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
  IUpdateModuleResponse,
  IGetTotalFundsResponse,
} from "../../../../domain/models/finance/fund/ModuleModel";
import { IModuleRepository } from "../../../../domain/repositories/finance/fund/IModuleRepository";
import { fundAdapter, fundResponseAdapter } from "./adapted/fund";
import { URLS } from "./urls";

// Interceptor para agregar token automáticamente
const getAxiosInstance = () => {
  const instance = axios.create();
  instance.interceptors.request.use((config) => {
    const authDataString = localStorage.getItem("kt-auth-react-v");
    const authData = authDataString ? JSON.parse(authDataString) : null;
    const token = authData?.Jwt;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });
  return instance;
};

const axiosInstance = getAxiosInstance();

// Servicio para crear un fondo
const createRepository: IModuleRepository["create"] = async ({
  payload,
}: {
  payload: ICreateModuleRequest;
}): Promise<ICreateModuleResponse> => {
  const response = await axiosInstance.post(`${URLS.CREATE}`, fundAdapter(payload));
  return fundResponseAdapter(response.data.data);
};

// Servicio para obtener un fondo por su ID
const getByIdRepository: IModuleRepository["getById"] = async ({
  id,
}: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  const response = await axiosInstance.get(`${URLS.GET_BY_ID}/${id}`);
  return fundResponseAdapter(response.data.data);
};

// Servicio para obtener todos los fondos con paginación
const getAllRepository: IModuleRepository["getAll"] = async ({
  query,
}: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  const response = await axiosInstance.get(`${URLS.GET_ALL}?${query}`);
  const data = response.data.data;
  return {
    data: (data.data || []).map(fundResponseAdapter),
    total: data.total || 0,
    page: data.page || 1,
    pageSize: data.pageSize || 10,
    totalPages: data.totalPages || 0,
    totalCount: data.total || 0,
  };
};

// Servicio para actualizar un fondo
const updateRepository: IModuleRepository["update"] = async (
  { payload }: { payload: IUpdateModuleRequest }
): Promise<IUpdateModuleResponse> => {
  const response = await axiosInstance.put(
    `${URLS.UPDATE}/${payload.id}`,
    fundAdapter(payload as IUpdateModuleRequest)
  );
  return fundResponseAdapter(response.data.data);
};

// Servicio para eliminar fondos por array de ids
const deleteRepository: IModuleRepository["delete"] = async ({
  ids,
}: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  const promises = ids.map((id) => axiosInstance.delete(`${URLS.DELETE}/${id}`));
  await Promise.all(promises);
  return { status: true };
};

// Servicio para desactivar un fondo por su ID
const disableByIdRepository: IModuleRepository["disableById"] = async ({
  id,
}: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  await axiosInstance.delete(`${URLS.DELETE}/${id}`);
  return { status: true };
};

// Servicio para obtener el total de fondos
const getTotalFundsRepository: IModuleRepository["getTotalFunds"] = async (): Promise<IGetTotalFundsResponse> => {
  const response = await axiosInstance.get(`${URLS.GET_TOTAL}`);
  return response.data.data;
};

export {
  createRepository,
  deleteRepository,
  disableByIdRepository,
  getAllRepository,
  getByIdRepository,
  updateRepository,
  getTotalFundsRepository,
};

