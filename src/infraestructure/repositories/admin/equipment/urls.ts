const API_URL = import.meta.env.VITE_APP_API_URL;
export const URLS = {
  BASE: `${API_URL}/equipment`,
  CREATE: `${API_URL}/equipment/create`,
  UPDATE: `${API_URL}/equipment/update`,
  GET_BY_ID: `${API_URL}/equipment/find`,
  GET_ALL: `${API_URL}/equipment/list`,
  DISABLE: `${API_URL}/equipment/disable`,
  DISABLE_BATCH: `${API_URL}/equipment/batch/disable`,
} as const;


