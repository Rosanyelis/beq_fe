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
  IGetDebtSummaryRequest,
  IGetDebtSummaryResponse,
  IPayDebtRequest,
  IPayDebtResponse,
} from "../../../../domain/models/finance/debt/ModuleModel";
import { IModuleRepository } from "../../../../domain/repositories/finance/debt/IModuleRepository";
import { debtAdapter, debtResponseAdapter } from "./adapted/debt";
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

// Servicio para crear una deuda
const createRepository: IModuleRepository["create"] = async ({
  payload,
}: {
  payload: ICreateModuleRequest;
}): Promise<ICreateModuleResponse> => {
  const response = await axiosInstance.post(`${URLS.CREATE}`, debtAdapter(payload));
  return debtResponseAdapter(response.data.data);
};

// Servicio para obtener una deuda por su ID
const getByIdRepository: IModuleRepository["getById"] = async ({
  id,
}: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  const response = await axiosInstance.get(`${URLS.GET_BY_ID}/${id}`);
  return debtResponseAdapter(response.data.data);
};

// Servicio para obtener todas las deudas con paginación
const getAllRepository: IModuleRepository["getAll"] = async ({
  query,
}: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  const response = await axiosInstance.get(`${URLS.GET_ALL}?${query}`);
  const data = response.data.data;
  return {
    data: (data.data || []).map(debtResponseAdapter),
    total: data.total || 0,
    page: data.page || 1,
    pageSize: data.pageSize || 10,
    totalPages: data.totalPages || 0,
    totalCount: data.total || 0,
  };
};

// Servicio para actualizar una deuda
const updateRepository: IModuleRepository["update"] = async (
  { payload }: { payload: IUpdateModuleRequest }
): Promise<IUpdateModuleResponse> => {
  const response = await axiosInstance.put(
    `${URLS.UPDATE}/${payload.id}`,
    debtAdapter(payload as IUpdateModuleRequest)
  );
  return debtResponseAdapter(response.data.data);
};

// Servicio para eliminar deudas por array de ids
const deleteRepository: IModuleRepository["delete"] = async ({
  ids,
}: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  const promises = ids.map((id) => axiosInstance.delete(`${URLS.DELETE}/${id}`));
  await Promise.all(promises);
  return { status: true };
};

// Servicio para desactivar una deuda por su ID
const disableByIdRepository: IModuleRepository["disableById"] = async ({
  id,
}: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  await axiosInstance.delete(`${URLS.DELETE}/${id}`);
  return { status: true };
};

// Servicio para obtener el resumen de deudas
const getSummaryRepository: IModuleRepository["getSummary"] = async ({
  startDate,
  endDate,
}: IGetDebtSummaryRequest): Promise<IGetDebtSummaryResponse[]> => {
  const params = new URLSearchParams();
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);
  
  const response = await axiosInstance.get(`${URLS.GET_SUMMARY}?${params.toString()}`);
  return response.data.data;
};

// Servicio para registrar un pago de deuda
const payDebtRepository: IModuleRepository["payDebt"] = async ({
  id,
  payment_amount,
}: IPayDebtRequest): Promise<IPayDebtResponse> => {
  const response = await axiosInstance.post(`${URLS.PAY_DEBT}/${id}`, {
    payment_amount,
  });
  return response.data.data;
};

export {
  createRepository,
  deleteRepository,
  disableByIdRepository,
  getAllRepository,
  getByIdRepository,
  updateRepository,
  getSummaryRepository,
  payDebtRepository,
};

