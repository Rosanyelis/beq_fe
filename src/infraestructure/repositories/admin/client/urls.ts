const API_URL = import.meta.env.VITE_APP_API_URL;
export const URLS = {
  GET_ALL: `${API_URL}/client/list`,
  GET_BY_ID: `${API_URL}/client/find`,
  CREATE: `${API_URL}/client/create`,
  UPDATE: `${API_URL}/client/update`,
  TOGGLE: `${API_URL}/client/disable`,
  TOGGLE_VIP: `${API_URL}/client/toggle/vip`,
  BATCH_DISABLE: `${API_URL}/client/batch/disable`,
  GET_CLIENT_ACCOUNT: `${API_URL}/client/client-account`,
};
