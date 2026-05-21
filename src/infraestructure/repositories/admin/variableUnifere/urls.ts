const API_URL = import.meta.env.VITE_APP_API_URL;
export const URLS = {
  GET_ALL: `${API_URL}/type/list`,
  GET_BY_ID: `${API_URL}/type`,
  CREATE: `${API_URL}/type`,
  UPDATE: `${API_URL}/type/update`,
  TOGGLE: `${API_URL}/type`, // Para alternar estado (habilitar/deshabilitar)
  DELETE: `${API_URL}/type/batch/disable`,
};
