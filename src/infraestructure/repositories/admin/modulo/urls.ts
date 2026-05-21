const API_URL = import.meta.env.VITE_APP_HOMOLOGACION_API_URL2;
export const URLS = {
  GET_ALL: `${API_URL}/modulos`,
  GET_BY_ID: `${API_URL}/modulos`,
  CREATE: `${API_URL}/modulos`,
  UPDATE: `${API_URL}/modulos`,
  DISABLE: `${API_URL}/modulos`,
  DISABLE_BATCH: `${API_URL}/modulos/batch/disable`,
  GET_CLIENT_ACCOUNT: `${API_URL}/client/client-account`,
};
