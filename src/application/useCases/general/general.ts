import { IFilterResponse, IStoreResponse, ISupplierResponse, IWarehouseResponse } from "../../../domain/models/generalModel";
import VG from "../../../infraestructure/repositories/general/GeneralRepository";

const getActiveStatusListUseCase = (all?: boolean): IFilterResponse[] => {
  const list = [
    { name: "Activo", value: "1" },
    { name: "Inactivo", value: "0" },
  ];
  // return all ? [...list, { name: "Todos", value: "" }] : list;
  return list;
};
const getActiveVIPStatusListUseCase = (): IFilterResponse[] => {
  const list = [
    { name: "VIP", value: "1" },
    { name: "Normal", value: "0" },
  ];
  return list;
};
const getGeneralVariablesUseCase = async ({ category }: { category: string }): Promise<IFilterResponse[]> => {
  return await VG.getGeneralVariablesRepository({ category });
};

const getRolesListUseCase = async (): Promise<IFilterResponse[]> => {
  return await VG.getRolesRepository();
};

const getSuppliersListUseCase = async (): Promise<ISupplierResponse[]> => {
  return await VG.getSuppliersRepository();
};

const getStoresListUseCase = async (): Promise<IStoreResponse[]> => {
  return await VG.getStoresRepository();
};

const getWarehousesListUseCase = async (storeId: number): Promise<IWarehouseResponse[]> => {
  return await VG.getWarehousesRepository(storeId);
};

const getInventarioTipoOrigenListUseCase = async (): Promise<IFilterResponse[]> => {
  return await VG.getInventarioTipoOrigenRepository();
};
const getInventarioTipoDocumentoListUseCase = async (): Promise<IFilterResponse[]> => {
  return await VG.getInventarioTipoDocumentoRepository();
};
const getInventarioDocumentoListUseCase = async (): Promise<IFilterResponse[]> => {
  return await VG.getInventarioDocumentoRepository();
};
const getVariableUnifereListUseCase = async (tableName: string): Promise<IFilterResponse[]> => {
  return await VG.getVariableUnifereRepository(tableName);
};

const getServiceSheetProcessStatusListUseCase = (all?: boolean): IFilterResponse[] => {
  const list = [
    { name: "Registrado", value: "REGISTRADO" },
    { name: "Firmado", value: "FIRMADO" },
    { name: "Asignado", value: "ASIGNADO" },
    { name: "En Proceso", value: "EN PROCESO" },
    { name: "Observado", value: "OBSERVADO" },
    { name: "Por Recoger", value: "POR RECOGER" },
    { name: "Atrasado", value: "ATRASADO" },
    { name: "Finalizado", value: "FINALIZADO" },
  ];
  return all ? [...list, { name: "Todos", value: "" }] : list;
};

export default {
  getActiveStatusListUseCase, //ESTADOS DE ACTIVO Y INACTIVO
  getGeneralVariablesUseCase, //trae todos los datos generales por categoria
  getRolesListUseCase, //trae todos los roles
  getSuppliersListUseCase, // trae todo los porvedores activos
  getStoresListUseCase, // trae todo las tiendas
  getWarehousesListUseCase, // trae todo los almacenes
  getInventarioTipoOrigenListUseCase, // trae todo los tipos de origen
  getInventarioTipoDocumentoListUseCase, // trae todo los tipos de documento de inventario de entrada y salida
  getInventarioDocumentoListUseCase, // trae todo los documentos de inventario 
  getActiveVIPStatusListUseCase, // trae todo los estados de VIP
  getVariableUnifereListUseCase, // trae todas las variables unifere
  getServiceSheetProcessStatusListUseCase, // trae todos los estados de proceso de ServiceSheet
};
