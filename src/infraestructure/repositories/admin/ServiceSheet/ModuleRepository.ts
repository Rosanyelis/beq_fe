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
	IListByStateResponse,
	IListByStateFilters,
	ISetObservedRequest,
	ISetObservedResponse,
} from "../../../../domain/models/admin/ServiceSheet/ModuleModel";
import { IModuleRepository } from "../../../../domain/repositories/admin/ServiceSheet/IModuleRepository";
import { URLS } from "./urls";
import { serviceSheetAdapter } from "./adapted/serviceSheet";

// Servicio para crear una hoja de servicio
const createRepository: IModuleRepository["create"] = async ({
	payload,
}: {
	payload: ICreateModuleRequest;
}): Promise<ICreateModuleResponse> => {
	const response = await axios.post(`${URLS.CREATE}`, serviceSheetAdapter(payload as ICreateModuleRequest));
	return response.data;
};

// Servicio para obtener una hoja de servicio por su ID
const getByIdRepository: IModuleRepository["getById"] = async ({
	id,
}: IGetModuleByIdRequest): Promise<IGetModuleByIdResponse> => {
	const response = await axios.get(`${URLS.GET_BY_ID}/${id}`);
	// La API devuelve: { status: true, code: 200, data: {...} }
	// Necesitamos extraer response.data.data
	return response.data?.data || response.data;
};

// Servicio para obtener todas las hojas de servicio (listado por tenant)
const getAllRepository: IModuleRepository["getAll"] = async ({
	query,
}: IListModuleQueryRequest): Promise<IListModuleQueryResponse> => {
	const response = await axios.get(`${URLS.GET_ALL}${query ? `?${query}` : ""}`);
	
	// La API devuelve: { status: true, code: 200, data: { page: 1, totalCount: 1, data: [...], pageSize: 10 } }
	// O puede devolver directamente un array
	let apiData = response.data;
	
	// Si la respuesta tiene estructura { status, code, data }, extraer el objeto data
	if (apiData && apiData.data && typeof apiData.data === 'object' && !Array.isArray(apiData.data)) {
		apiData = apiData.data;
	}
	
	// Extraer el array de datos y la paginación
	const dataArray = Array.isArray(apiData) 
		? apiData 
		: (apiData?.data && Array.isArray(apiData.data) ? apiData.data : []);
	
	const totalCount = Array.isArray(apiData)
		? apiData.length
		: (apiData?.totalCount ?? 0);
	
	const page = apiData?.page ?? 1;
	const pageSize = apiData?.pageSize ?? dataArray.length;
	
	return {
		data: dataArray,
		totalCount,
		page,
		pageSize,
	};
};

// Servicio para actualizar una hoja de servicio
const updateRepository: IModuleRepository["update"] = async (
	{ payload }: { payload: IUpdateModuleRequest }
): Promise<IUpdateModuleResponse> => {
	const response = await axios.put(`${URLS.UPDATE}/${payload.id}`, serviceSheetAdapter(payload as ICreateModuleRequest));
	return { status: true };
};

// Servicio para eliminar (soft delete) por id (se usa el primer id del array)
const deleteRepository: IModuleRepository["delete"] = async ({
	ids,
}: IDeleteModuleRequest): Promise<IDeleteModuleResponse> => {
	// Eliminar el primer ID del array
	if (ids.length > 0) {
		const response = await axios.delete(`${URLS.DELETE}/${ids[0]}`);
		return { status: response.data.data === true };
	}
	return { status: false };
};

// Servicio para desactivar por ID (soft delete)
const disableByIdRepository: IModuleRepository["disableById"] = async ({
	id,
}: IDisableByIdRequest): Promise<IDisableByIdResponse> => {
	const response = await axios.delete(`${URLS.DELETE}/${id}`);
	return { status: response.data.data === true };
};

// Servicio para obtener el reporte PDF
const getReportRepository: IModuleRepository["getReport"] = async ({ id }: { id: number }) => {
	const response = await axios.post(
		`${URLS.REPORT}/${id}`,
		{}, // body vacío
		{
			responseType: "blob",
			headers: {
				Accept: "application/pdf",
			},
		}
	);
	return response.data as Blob;
};

// Servicio para obtener el reporte PDF enviando firma
// Nota: Según la nueva API, la firma se envía en el endpoint de reporte
// Si el backend requiere POST con firma, se puede implementar aquí
const getReportWithSignatureRepository: IModuleRepository["getReportWithSignature"] = async ({
	id,
	img_firma,
}: {
	id: number;
	img_firma: string;
}) => {
	// Por ahora, usamos GET para el reporte. Si el backend requiere POST con firma, actualizar aquí
	const response = await axios.get(
		`${URLS.REPORT}/${id}`,
		{
			responseType: "blob",
			headers: {
				Accept: "application/pdf",
			},
		}
	);
	// Si el backend devuelve una URL en lugar de blob, ajustar según respuesta real
	const blob = response.data as Blob;
	const url = URL.createObjectURL(blob);
	return { url };
};

// Servicio para obtener hojas de servicio agrupadas por estado
const getListByStateRepository: IModuleRepository["getListByState"] = async (
	filters?: IListByStateFilters
): Promise<IListByStateResponse> => {
	const queryParams = new URLSearchParams();
	
	if (filters?.startDate) queryParams.append("startDate", filters.startDate);
	if (filters?.endDate) queryParams.append("endDate", filters.endDate);
	if (filters?.storeId) queryParams.append("storeId", filters.storeId.toString());
	if (filters?.isActive !== undefined) {
		const isActiveValue = typeof filters.isActive === "boolean" 
			? (filters.isActive ? "true" : "false")
			: filters.isActive;
		queryParams.append("isActive", isActiveValue);
	}
	if (filters?.clientId) queryParams.append("clientId", filters.clientId.toString());
	if (filters?.deliveryStartDate) queryParams.append("deliveryStartDate", filters.deliveryStartDate);
	if (filters?.deliveryEndDate) queryParams.append("deliveryEndDate", filters.deliveryEndDate);

	const response = await axios.get(`${URLS.LIST_BY_STATE}?${queryParams.toString()}`);
	// La respuesta viene directamente con la estructura de estados
	// Si la respuesta tiene un campo 'data', extraerlo; de lo contrario, usar la respuesta completa
	const responseData = response.data?.data || response.data;
	console.log("📦 Respuesta del backend (getListByStateRepository):", responseData);
	console.log("📦 Tipo de respuesta:", typeof responseData);
	console.log("📦 Tiene COTIZANDO?:", responseData?.COTIZANDO);
	return responseData;
};

// Servicio para marcar hoja de servicio como observada
const setObservedRepository: IModuleRepository["setObserved"] = async ({
	payload,
}: {
	payload: ISetObservedRequest;
}): Promise<ISetObservedResponse> => {
	const formData = new FormData();
	formData.append("observation", payload.observation);

	// Agregar imágenes si existen
	if (payload.images && payload.images.length > 0) {
		payload.images.forEach((image: File) => {
			formData.append("images", image);
		});
	}

	const response = await axios.post(`${URLS.SET_OBSERVED}/${payload.id}`, formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
	return response.data;
};

export {
	createRepository,
	deleteRepository,
	disableByIdRepository,
	getAllRepository,
	getByIdRepository,
	updateRepository,
	getReportRepository,
	getReportWithSignatureRepository,
	getListByStateRepository,
	setObservedRepository,
};
