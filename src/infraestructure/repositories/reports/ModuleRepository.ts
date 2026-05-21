import axios from "axios";
import {
  IFinancialReportRequest,
  IFinancialReportResponse,
  ISalesReportRequest,
  ISalesReportResponse,
  ITopProductsReportRequest,
  ITopProductsReportResponse,
  ITopServicesReportRequest,
  ITopServicesReportResponse,
  ITopClientsReportRequest,
  ITopClientsReportResponse,
  IInventoryReportRequest,
  IInventoryReportResponse,
} from "../../../domain/models/reports/ModuleModel";
import { IModuleRepository } from "../../../domain/repositories/reports/IModuleRepository";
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

// Servicio para obtener el reporte financiero
const getFinancialReportRepository: IModuleRepository["getFinancialReport"] = async ({
  startDate,
  endDate,
}: IFinancialReportRequest): Promise<IFinancialReportResponse[]> => {
  const params = new URLSearchParams();
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);
  
  const response = await axiosInstance.get(`${URLS.FINANCIAL}?${params.toString()}`);
  return response.data.data;
};

// Servicio para obtener el reporte de ventas
const getSalesReportRepository: IModuleRepository["getSalesReport"] = async ({
  startDate,
  endDate,
  storeId,
}: ISalesReportRequest): Promise<ISalesReportResponse[]> => {
  const params = new URLSearchParams();
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);
  if (storeId) params.append("storeId", storeId.toString());
  
  const response = await axiosInstance.get(`${URLS.SALES}?${params.toString()}`);
  return response.data.data;
};

// Servicio para obtener el reporte de productos más vendidos
const getTopProductsReportRepository: IModuleRepository["getTopProductsReport"] = async ({
  startDate,
  endDate,
  storeId,
}: ITopProductsReportRequest): Promise<ITopProductsReportResponse[]> => {
  const params = new URLSearchParams();
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);
  if (storeId) params.append("storeId", storeId.toString());
  
  const response = await axiosInstance.get(`${URLS.TOP_PRODUCTS}?${params.toString()}`);
  return response.data.data;
};

// Servicio para obtener el reporte de servicios más solicitados
const getTopServicesReportRepository: IModuleRepository["getTopServicesReport"] = async ({
  startDate,
  endDate,
  storeId,
}: ITopServicesReportRequest): Promise<ITopServicesReportResponse[]> => {
  const params = new URLSearchParams();
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);
  if (storeId) params.append("storeId", storeId.toString());
  
  const response = await axiosInstance.get(`${URLS.TOP_SERVICES}?${params.toString()}`);
  return response.data.data;
};

// Servicio para obtener el reporte de clientes
const getTopClientsReportRepository: IModuleRepository["getTopClientsReport"] = async ({
  startDate,
  endDate,
  storeId,
}: ITopClientsReportRequest): Promise<ITopClientsReportResponse[]> => {
  const params = new URLSearchParams();
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);
  if (storeId) params.append("storeId", storeId.toString());
  
  const response = await axiosInstance.get(`${URLS.TOP_CLIENTS}?${params.toString()}`);
  return response.data.data;
};

// Servicio para obtener el reporte de inventario
const getInventoryReportRepository: IModuleRepository["getInventoryReport"] = async ({
  startDate,
  endDate,
}: IInventoryReportRequest): Promise<IInventoryReportResponse[]> => {
  const params = new URLSearchParams();
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);
  
  const response = await axiosInstance.get(`${URLS.INVENTORY}?${params.toString()}`);
  return response.data.data;
};

export {
  getFinancialReportRepository,
  getSalesReportRepository,
  getTopProductsReportRepository,
  getTopServicesReportRepository,
  getTopClientsReportRepository,
  getInventoryReportRepository,
};

