const API_URL = import.meta.env.VITE_APP_API_URL;
export const URLS = {
	GET_ALL: `${API_URL}/service_sheet/list`,
	GET_BY_ID: `${API_URL}/service_sheet/find`, // append /:id
	CREATE: `${API_URL}/service_sheet`,
	UPDATE: `${API_URL}/service_sheet/update`, // append /:id
	DELETE: `${API_URL}/service_sheet`, // append /:id (soft delete)
	REPORT: `${API_URL}/service_sheet/report`, // append /:id/report
	LIST_BY_STATE: `${API_URL}/service_sheet/list-by-state`,
	SET_OBSERVED: `${API_URL}/service_sheet/set-observed`,
};
