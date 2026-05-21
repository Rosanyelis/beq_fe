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
  IGetBalanceRequest,
  IGetBalanceResponse,
} from "../../../../domain/models/finance/transaction/ModuleModel";
import { IModuleRepository } from "../../../../domain/repositories/finance/transaction/IModuleRepository";
import { transactionAdapter, transactionResponseAdapter } from "./adapted/transaction";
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

// Servicio para crear una transacción
const createRepository: IModuleRepository["create"] = async ({
  payload,
}: {
  payload: ICreateModuleRequest;
}): Promise<ICreateModuleResponse> => {
  const response = await axiosInstance.post(`${URLS.CREATE}`, transactionAdapter(payload));
  return transactionResponseAdapter(response.data.data);
};

// Servicio para obtener una transacción por su ID
const getByIdRepository: IModuleRepository["getById"] = async ({
  id,
}: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  const response = await axiosInstance.get(`${URLS.GET_BY_ID}/${id}`);
  return transactionResponseAdapter(response.data.data);
};

// Servicio para obtener todas las transacciones con paginación
const getAllRepository: IModuleRepository["getAll"] = async ({
  query,
}: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  const response = await axiosInstance.get(`${URLS.GET_ALL}?${query}`);
  const data = response.data.data;
  return {
    data: (data.data || []).map(transactionResponseAdapter),
    total: data.total || 0,
    page: data.page || 1,
    pageSize: data.pageSize || 10,
    totalPages: data.totalPages || 0,
    totalCount: data.total || 0,
  };
};

// Servicio para actualizar una transacción
const updateRepository: IModuleRepository["update"] = async (
  { payload }: { payload: IUpdateModuleRequest }
): Promise<IUpdateModuleResponse> => {
  const response = await axiosInstance.put(
    `${URLS.UPDATE}/${payload.id}`,
    transactionAdapter(payload as IUpdateModuleRequest)
  );
  return transactionResponseAdapter(response.data.data);
};

// Servicio para eliminar transacciones por array de ids
const deleteRepository: IModuleRepository["delete"] = async ({
  ids,
}: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  // Eliminar una por una ya que el endpoint es DELETE /:id
  const promises = ids.map((id) => axiosInstance.delete(`${URLS.DELETE}/${id}`));
  await Promise.all(promises);
  return { status: true };
};

// Servicio para desactivar una transacción por su ID (usando delete)
const disableByIdRepository: IModuleRepository["disableById"] = async ({
  id,
}: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  await axiosInstance.delete(`${URLS.DELETE}/${id}`);
  return { status: true };
};

// Servicio para obtener el balance financiero
const getBalanceRepository: IModuleRepository["getBalance"] = async ({
  startDate,
  endDate,
}: IGetBalanceRequest): Promise<IGetBalanceResponse> => {
  const params = new URLSearchParams();
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);
  
  const response = await axiosInstance.get(`${URLS.GET_BALANCE}?${params.toString()}`);
  return response.data.data;
};

export {
  createRepository,
  deleteRepository,
  disableByIdRepository,
  getAllRepository,
  getByIdRepository,
  updateRepository,
  getBalanceRepository,
};

