const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:4700/api";
export const URLS = {
  GET_ALL: `${API_URL}/finance/transaction/find`,
  GET_BY_ID: `${API_URL}/finance/transaction/find`,
  CREATE: `${API_URL}/finance/transaction/create`,
  UPDATE: `${API_URL}/finance/transaction/update`,
  DELETE: `${API_URL}/finance/transaction/delete`,
  GET_BALANCE: `${API_URL}/finance/transaction/balance`,
};

