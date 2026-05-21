import axios from "axios";
import { IFilterResponse, IStoreResponse, ISupplierResponse, IWarehouseResponse } from "../../../domain/models/generalModel";

const API_URL = import.meta.env.VITE_APP_API_URL;
const URLS = {
  // ========================================================================
  // RUTAS DE GENERAL
  // ========================================================================
  GET_DOCUMENT_TYPES: `${API_URL}/variable_general/list`,
  GET_ROLES: `${API_URL}/role/list`,

  // ========================================================================
  // RUTAS DE SUPPLIERS
  // ========================================================================
  GET_SUPPLIERS: `${API_URL}/supplier/all-active`,

  // ========================================================================
  // RUTAS DE INVENTARIO
  // ========================================================================
  GET_STORES: `${API_URL}/store/list/select`,
  GET_WAREHOUSES: `${API_URL}/store/list/warehouse/select`,
  GET_TIPO_DOCUMENTO: `${API_URL}/inventory/getTipoDocumento`,
  GET_TIPO_OPERACION: `${API_URL}/inventory/getTipoOperacion`,
  GET_TIPO_ORIGEN: `${API_URL}/inventory/getTipoOrigen`,
  GET_VARIABLE_UNIFERE: `${API_URL}/type/options`,
};

const getGeneralVariablesRepository = async ({ category }: { category: string }): Promise<IFilterResponse[]> => {
  const response = await axios.get(`${URLS.GET_DOCUMENT_TYPES}?category=${category}`);
  return response.data.data;
};

const getRolesRepository = async (): Promise<IFilterResponse[]> => {
  const response = await axios.get(`${URLS.GET_ROLES}`);
  return response.data.data.rows;
};

const getSuppliersRepository = async (): Promise<ISupplierResponse[]> => {
  const response = await axios.get(`${URLS.GET_SUPPLIERS}`);
  return response.data.data;
};

const getStoresRepository = async (): Promise<IStoreResponse[]> => {
  const response = await axios.get(`${URLS.GET_STORES}`);
  return response.data.data;
};

const getWarehousesRepository = async (storeId: number): Promise<IWarehouseResponse[]> => {
  const response = await axios.get(`${URLS.GET_WAREHOUSES}?storeId=${storeId}`);
  return response.data.data;
};

const getInventarioTipoOrigenRepository = async (): Promise<IFilterResponse[]> => {
  const response = await axios.get(`${URLS.GET_TIPO_ORIGEN}?pageSize=1000`);
  return response.data.data;
};

const getInventarioTipoDocumentoRepository = async (): Promise<IFilterResponse[]> => {
  const response = await axios.get(`${URLS.GET_TIPO_DOCUMENTO}?pageSize=1000`);
  return response.data.data;
};
const getInventarioDocumentoRepository = async (): Promise<IFilterResponse[]> => {
  const response = await axios.get(`${URLS.GET_TIPO_OPERACION}?pageSize=1000`);
  return response.data.data;
};

const getVariableUnifereRepository = async (tableName: string): Promise<IFilterResponse[]> => {
  const response = await axios.get(`${URLS.GET_VARIABLE_UNIFERE}?table_name=${tableName}`);
  return response.data.data;
};

export default {
  getGeneralVariablesRepository, //trae todos los datos generales por categoria
  getRolesRepository, //trae todos los roles
  getSuppliersRepository, //trae todos los proveedores activos
  getStoresRepository, //trae todos las tiendas
  getWarehousesRepository, //trae todos los almacenes
  getInventarioTipoOrigenRepository, //trae todos los tipos de origen
  getInventarioTipoDocumentoRepository, //trae todos los tipos de documento
  getInventarioDocumentoRepository, //trae todos los documentos
  getVariableUnifereRepository, //trae todas las variables unifere
};
