const API_URL = import.meta.env.VITE_APP_API_URL;

export const URLS = {
  GET_ALL: `${API_URL}/supplier/list`,
  GET_BY_ID: `${API_URL}/supplier/find`,
  CREATE: `${API_URL}/supplier/create`,
  UPDATE: `${API_URL}/supplier/update`,
  DISABLE: `${API_URL}/supplier/disable`,
  DISABLE_BATCH: `${API_URL}/supplier/batch/disable`,
  GET_ALL_ACTIVE: `${API_URL}/supplier/all-active`,
  GET_SUPPLIER_ACCOUNT: `${API_URL}/supplier/supplier-account`,
};