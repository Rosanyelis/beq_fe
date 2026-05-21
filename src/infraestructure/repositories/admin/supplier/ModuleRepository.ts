import axios from "axios";
import {
  ICreateModuleRequest,
  ICreateModuleResponse,
  IDeleteModuleRequest,
  IDeleteModuleResponse,
  IDisableModuleByIdRequest,
  IDisableModuleByIdResponse,
  IGetModuleByIdRequest,
  IGetModuleByIdResponse,
  IListModuleQueryRequest,
  IListModuleQueryResponse,
  IUpdateModuleRequest,
  IUpdateModuleResponse,
 
} from "../../../../domain/models/admin/supplier/ModuleModel";
import { IModuleRepository } from "../../../../domain/repositories/admin/supplier/IModuleRepository";
import { URLS } from "./urls";
import { supplierAdapter } from "./adapted/supplier";
// Servicio para crear un proveedor
const createRepository: IModuleRepository["create"] = async ({
  payload,
}: {
  payload: ICreateModuleRequest;
}): Promise<ICreateModuleResponse> => {
  const response = await axios.post(`${URLS.CREATE}`, supplierAdapter(payload));
  return response.data.data;
};

// Servicio para obtener un proveedor por su ID
const getByIdRepository: IModuleRepository["getById"] = async ({
  id,
}: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  const response = await axios.get(`${URLS.GET_BY_ID}/${id}`);
  return response.data.data;
};

// Servicio para obtener todos los proveedores con paginación
const getAllRepository: IModuleRepository["getAll"] = async ({
  query,
}: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  const response = await axios.get(`${URLS.GET_ALL}?${query}`);
  const data = response.data.data;
  // Adaptar la respuesta para mantener compatibilidad
  return {
    ...data,
    totalCount: data.total || data.totalCount || 0, // Mantener compatibilidad
  };
};

// Servicio para actualizar un proveedor
const updateRepository: IModuleRepository["update"] = async (
  { payload }: { payload: IUpdateModuleRequest }
): Promise<IUpdateModuleResponse> => {
  const response = await axios.put(`${URLS.UPDATE}/${payload.id}`, supplierAdapter(payload as IUpdateModuleRequest));
  return response.data;
};

// Servicio para eliminar proveedores por array de ids
const deleteRepository: IModuleRepository["delete"] = async ({
  ids,
}: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  const response = await axios.put(`${URLS.DISABLE_BATCH}`, { ids });
  return response.data;
};

// Servicio para desactivar un proveedor por su ID
const disableByIdRepository: IModuleRepository["disableById"] = async ({
  id,
}: IDisableModuleByIdRequest): Promise<IDisableModuleByIdResponse> => {
  const response = await axios.put(`${URLS.DISABLE}/${id}`);
  return response.data;
};

export {
  getByIdRepository,
  createRepository,
  updateRepository,
  deleteRepository,
  getAllRepository,
  disableByIdRepository,
};