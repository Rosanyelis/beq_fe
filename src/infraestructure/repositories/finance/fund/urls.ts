const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:4700/api";
export const URLS = {
  GET_ALL: `${API_URL}/finance/fund/find`,
  GET_BY_ID: `${API_URL}/finance/fund/find`,
  CREATE: `${API_URL}/finance/fund/create`,
  UPDATE: `${API_URL}/finance/fund/update`,
  DELETE: `${API_URL}/finance/fund/delete`,
  GET_TOTAL: `${API_URL}/finance/fund/total`,
};

