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
} from "../../../../domain/models/security/user/userModel";
import { IModuleRepository } from "../../../../domain/repositories/security/user/IModuleRepository";
import { URLS } from "./urls";
import { userAdapter } from "./adapted/user";

// Servicio para crear un item
const createRepository: IModuleRepository["create"] = async ({
  payload,
}: {
  payload: ICreateModuleRequest;
}): Promise<ICreateModuleResponse> => {
  const response = await axios.post(`${URLS.CREATE}`, { ...userAdapter(payload as IUpdateModuleRequest) });
  return response.data;
};

// Servicio para obtener un item por su ID
const getByIdRepository: IModuleRepository["getById"] = async ({
  id,
}: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  const response = await axios.get(`${URLS.GET_BY_ID}/${id}`);
  return response.data.data;
};

// Servicio para obtener todos los items con paginación
const getAllRepository: IModuleRepository["getAll"] = async ({
  query,
}: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  const response = await axios.get(`${URLS.GET_ALL}?${query}`);
  return response.data.data;
};

// Servicio para actualizar un item
const updateRepository: IModuleRepository["update"] = async (
  { payload }: { payload: IUpdateModuleRequest } // Ajustado para que el payload sea directamente el objeto
): Promise<IUpdateModuleResponse> => {
  const response = await axios.put(`${URLS.UPDATE}/${payload.id}`, { ...userAdapter(payload as IUpdateModuleRequest)});
  return response.data;
};

// Servicio para eliminar un item por array de ids
const deleteRepository: IModuleRepository["delete"] = async ({
  ids,
}: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  const response = await axios.put(`${URLS.DISABLE_BATCH}`, {  ids  });
  return response.data;
};
// Servicio para desactivar un item por su ID
const disableByIdRepository: IModuleRepository["disableById"] = async ({
  id,
}: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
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
