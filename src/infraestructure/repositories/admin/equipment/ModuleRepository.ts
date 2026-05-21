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
} from "../../../../domain/models/admin/equipment/ModuleModel";
import { IModuleRepository } from "../../../../domain/repositories/admin/equipment/IModuleRepository";
import { equipmentAdapter } from "./adapted/equipment";
import { URLS } from "./urls";

// Crear equipo
const createRepository: IModuleRepository["create"] = async ({ payload }: { payload: ICreateModuleRequest }): Promise<ICreateModuleResponse> => {
  const response = await axios.post(`${URLS.CREATE}`, equipmentAdapter(payload));
  return response.data;
};

// Obtener equipo por ID
const getByIdRepository: IModuleRepository["getById"] = async ({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  const response = await axios.get(`${URLS.GET_BY_ID}/${id}`);
  return response.data.data;
};

// Listar equipos (paginado)
const getAllRepository: IModuleRepository["getAll"] = async ({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  const response = await axios.get(`${URLS.GET_ALL}?${query}`);
  return response.data.data;
};

// Actualizar equipo
const updateRepository: IModuleRepository["update"] = async ({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse> => {
  const response = await axios.put(`${URLS.UPDATE}/${payload.id}`, equipmentAdapter(payload));
  return response.data;
};

// Deshabilitar equipo por ID (toggle)
const disableByIdRepository: IModuleRepository["disableById"] = async ({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  const response = await axios.put(`${URLS.DISABLE}/${id}`);
  return response.data;
};

// Deshabilitar en lote
const deleteRepository: IModuleRepository["delete"] = async ({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  const response = await axios.put(`${URLS.DISABLE_BATCH}`, { ids });
  return response.data;
};

export {
  createRepository,
  getByIdRepository,
  getAllRepository,
  updateRepository,
  disableByIdRepository,
  deleteRepository,
};


