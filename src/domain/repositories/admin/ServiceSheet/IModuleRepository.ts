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
	IListByStateResponse,
	IListByStateFilters,
	ISetObservedRequest,
	ISetObservedResponse,
} from "../../../models/admin/ServiceSheet/ModuleModel";
import { ID } from "../../../../_metronic/helpers";

// Repositorio de ServiceSheet usando las interfaces correctas
export interface IModuleRepository {
	// Devuelve una respuesta con lista de hojas de servicio
	getAll({ query }: IListModuleQueryRequest): Promise<IListModuleQueryResponse>;

	// Devuelve una hoja de servicio por su id
	getById({ id }: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse>;

	// Crea una hoja de servicio
	create({ payload }: { payload: ICreateModuleRequest }): Promise<ICreateModuleResponse>;

	// Actualiza una hoja de servicio
	update({ payload }: { payload: IUpdateModuleRequest }): Promise<IUpdateModuleResponse>;

	// Elimina (soft delete) una hoja de servicio (se usará el primer id)
	delete({ ids }: IDeleteModuleRequest): Promise<IDeleteModuleResponse>;

	// Desactiva por ID (si aplica en este módulo)
	disableById({ id }: IDisableByIdRequest): Promise<IDisableByIdResponse>;

	// Obtener reporte PDF por ID
	getReport({ id }: { id: ID }): Promise<Blob>;

	// Obtener reporte PDF enviando firma (imagen base64) - devuelve URL del PDF en S3
	getReportWithSignature({ id, img_firma }: { id: ID; img_firma: string }): Promise<{ url: string }>;

	// Obtener hojas de servicio agrupadas por estado
	getListByState(filters?: IListByStateFilters): Promise<IListByStateResponse>;

	// Marcar hoja de servicio como observada
	setObserved({ payload }: { payload: ISetObservedRequest }): Promise<ISetObservedResponse>;
}