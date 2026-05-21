const API_URL = import.meta.env.VITE_APP_API_URL;
export const URLS = {
  GET_ALL: `${API_URL}/user/list`,
  GET_BY_ID: `${API_URL}/user/find`,
  CREATE: `${API_URL}/user/create`,
  UPDATE: `${API_URL}/user/update`,
  DISABLE: `${API_URL}/user/disable`,
  DISABLE_BATCH: `${API_URL}/user/batch/disable`,
};
