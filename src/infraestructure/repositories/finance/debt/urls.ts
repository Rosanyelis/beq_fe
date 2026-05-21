const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:4700/api";
export const URLS = {
  GET_ALL: `${API_URL}/finance/debt/find`,
  GET_BY_ID: `${API_URL}/finance/debt/find`,
  CREATE: `${API_URL}/finance/debt/create`,
  UPDATE: `${API_URL}/finance/debt/update`,
  DELETE: `${API_URL}/finance/debt/delete`,
  GET_SUMMARY: `${API_URL}/finance/debt/summary`,
  PAY_DEBT: `${API_URL}/finance/debt/pay`,
};

