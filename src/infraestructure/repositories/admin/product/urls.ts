const API_URL = import.meta.env.VITE_APP_API_URL;
export const URLS = {
  GET_ALL: `${API_URL}/product/list`,
  GET_BY_ID: `${API_URL}/product/find`,
  CREATE: `${API_URL}/product/create`,
  UPDATE: `${API_URL}/product/update`,
  DISABLE: `${API_URL}/product/disable`,
  DISABLE_BATCH: `${API_URL}/product/batch/disable`,
  GET_ALL_BY_SERVICE_SHEET: `${API_URL}/product/with-prices`,
};


