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
} from "../../../../domain/models/admin/product/ModuleModel";
import { productAdapter } from "./adapted/product";
import { URLS } from "./urls";

// Función helper para parsear arrays desde JSON strings
const parseArrayField = (field: any): any[] | undefined => {
  if (!field) return undefined;
  if (Array.isArray(field)) return field;
  if (typeof field === 'string') {
    try {
      const parsed = JSON.parse(field);
      return Array.isArray(parsed) ? parsed : undefined;
    } catch {
      return undefined;
    }
  }
  return undefined;
};

// Función helper para parsear volume_price
const parseVolumePrice = (field: any): any[] | undefined => {
  if (!field) return undefined;
  if (Array.isArray(field)) return field;
  if (typeof field === 'string') {
    try {
      const parsed = JSON.parse(field);
      return Array.isArray(parsed) ? parsed : undefined;
    } catch {
      return undefined;
    }
  }
  return undefined;
};

// Crear producto
const createRepository = async ({
  payload,
}: {
  payload: ICreateModuleRequest;
}): Promise<ICreateModuleResponse> => {
  const response = await axios.post(`${URLS.CREATE}`, productAdapter(payload));
  // La API retorna successResponse con data = id (number)
  return response.data.data as number;
};

// Obtener producto por ID
const getByIdRepository = async ({
  id,
}: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
  const response = await axios.get(`${URLS.GET_BY_ID}/${id}`);
  const data = response.data.data;
  
  // Parsear arrays si vienen como string JSON
  data.category = parseArrayField(data.category);
  data.subcategory = parseArrayField(data.subcategory);
  data.color = parseArrayField(data.color);
  data.material = parseArrayField(data.material);
  data.customization_type = parseArrayField(data.customization_type);
  data.supplier = parseArrayField(data.supplier);
  data.alternate_supplier = parseArrayField(data.alternate_supplier);
  data.secondary_images = parseArrayField(data.secondary_images);
  data.volume_price = parseVolumePrice(data.volume_price);
  
  return data;
};

// Listar productos con paginación/filtros
const getAllRepository = async ({
  query,
}: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  const response = await axios.get(`${URLS.GET_ALL}?${query}`);
  const data = response.data.data;
  
  // Parsear arrays si vienen como string JSON (defensivo)
  if (data.data && Array.isArray(data.data)) {
    data.data = data.data.map((item: any) => {
      item.category = parseArrayField(item.category);
      item.subcategory = parseArrayField(item.subcategory);
      item.color = parseArrayField(item.color);
      item.material = parseArrayField(item.material);
      item.customization_type = parseArrayField(item.customization_type);
      item.supplier = parseArrayField(item.supplier);
      item.alternate_supplier = parseArrayField(item.alternate_supplier);
      item.secondary_images = parseArrayField(item.secondary_images);
      item.volume_price = parseVolumePrice(item.volume_price);
      return item;
    });
  }
  
  // Mapear total a totalCount para compatibilidad
  return {
    ...data,
    totalCount: data.total || data.totalCount || 0,
  };
};

// Actualizar producto (API devuelve string plano)
const updateRepository = async ({
  payload,
}: {
  payload: IUpdateModuleRequest;
}): Promise<IUpdateModuleResponse> => {
  const response = await axios.put(
    `${URLS.UPDATE}/${payload.id}`,
    productAdapter(payload)
  );
  // La API documenta string plano
  return response.data as string;
};

// Deshabilitar por lote
const deleteRepository = async ({
  ids,
}: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
  const response = await axios.put(`${URLS.DISABLE_BATCH}`, { ids });
  return response.data;
};

// Habilitar/Deshabilitar por ID
const disableByIdRepository = async ({
  id,
}: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
  const response = await axios.put(`${URLS.DISABLE}/${id}`);
  return response.data;
};

// Servicio para obtener todos los productos por hoja de servicio
const getAllByServiceSheetRepository = async ({
  query,
}: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
  const response = await axios.get(`${URLS.GET_ALL_BY_SERVICE_SHEET}?${query}`);
  const data = response.data.data;
  
  // Parsear arrays si vienen como string JSON (defensivo)
  if (data.data && Array.isArray(data.data)) {
    data.data = data.data.map((item: any) => {
      item.category = parseArrayField(item.category);
      item.subcategory = parseArrayField(item.subcategory);
      item.color = parseArrayField(item.color);
      item.material = parseArrayField(item.material);
      item.customization_type = parseArrayField(item.customization_type);
      item.supplier = parseArrayField(item.supplier);
      item.alternate_supplier = parseArrayField(item.alternate_supplier);
      item.secondary_images = parseArrayField(item.secondary_images);
      item.volume_price = parseVolumePrice(item.volume_price);
      return item;
    });
  }
  
  // Mapear total a totalCount para compatibilidad
  return {
    ...data,
    totalCount: data.total || data.totalCount || 0,
  };
};

export {
  createRepository,
  deleteRepository,
  disableByIdRepository,
  getAllRepository,
  getByIdRepository,
  updateRepository,
  getAllByServiceSheetRepository,
};
