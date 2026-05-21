const API_URL = import.meta.env.VITE_APP_API_URL;
export const URLS = {
  GET_ALL: `${API_URL}/service/list`,
  GET_BY_ID: `${API_URL}/service/find`,
  CREATE: `${API_URL}/service/create`,
  UPDATE: `${API_URL}/service/update`,
  DISABLE: `${API_URL}/service/disable`,
  DISABLE_BATCH: `${API_URL}/service/batch/disable`,
  GET_SERVICE_ACCOUNT: `${API_URL}/service/service-account`,
  GET_ALL_BY_SERVICE_SHEET: `${API_URL}/service/with-prices`,
};
