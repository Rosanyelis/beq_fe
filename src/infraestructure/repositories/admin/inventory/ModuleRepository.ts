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
} from "../../../../domain/models/admin/inventory/ModuleModel";
import { inventoryAdapter } from "./adapted/inventory";
import { URLS } from "./urls";
import { IModuleRepository } from "../../../../domain/repositories/admin/inventory/IModuleRepository";

// Servicio para crear un inventario
const createRepository: IModuleRepository["create"] = async ({
  payload,
}: {
  payload: ICreateModuleRequest;
}): Promise<ICreateModuleResponse> => {
  const response = await axios.post(`${URLS.REGISTRO_INVENTARIO}`, inventoryAdapter(payload));
  return response.data;
};

// Servicio para obtener un inventario por su ID
const getByIdRepository: IModuleRepository["getById"] = async ({
  id,
}: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  const response = await axios.get(`${URLS.GET_INVENTORY_BY_ID}/${id}`);
  return response.data.data;
};

// Servicio para obtener todos los inventarios con paginación
const getAllRepository: IModuleRepository["getAll"] = async ({
  query,
}: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  const response = await axios.get(`${URLS.GET_ALL}?${query}`);
  return response.data.data;
};

// Servicio para actualizar un inventario
const updateRepository: IModuleRepository["update"] = async (
  { payload }: { payload: IUpdateModuleRequest }
): Promise<IUpdateModuleResponse> => {
  const response = await axios.put(`${URLS.REGISTRO_INVENTARIO}/${1}`, inventoryAdapter(payload as IUpdateModuleRequest));
  return response.data;
};

// Servicio para eliminar inventarios por array de ids
const deleteRepository: IModuleRepository["delete"] = async ({
  ids,
}: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  const response = await axios.put(`${URLS.DISABLE_BATCH}`, { ids });
  return response.data;
};

// Servicio para desactivar un inventario por su ID
const disableByIdRepository: IModuleRepository["disableById"] = async ({
  id,
}: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  const response = await axios.put(`${URLS.DISABLE}/${id}`);
  return response.data;
};

// // Servicio para exportar un reporte de inventario
// const exportReportRepository: IModuleRepository["exportReport"] = async ({
//   query,
// }: any): Promise<any> => {
//   const response = await axios.get(`${URLS.EXPORT_REPORT}?${query}`);
//   return response;
// };
// Servicio para exportar un reporte de inventario
const exportReportRepository: IModuleRepository["exportReport"] = async ({
  query,
}: any): Promise<any> => {
  const response = await axios.get(`${URLS.EXPORT_REPORT}?${query}`, {
    responseType: "blob", // 👈 Esto es CLAVE para archivos binarios (Excel, PDF, etc.)
  });
  return response;
};

export {
  getByIdRepository,
  createRepository,
  updateRepository,
  deleteRepository,
  getAllRepository,
  disableByIdRepository,
  exportReportRepository
};