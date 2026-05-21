import qs from "qs";

const API_AUTH = import.meta.env.VITE_APP_ONE_LOGIN_AUTH_URL;
const CLIENT_ID = import.meta.env.VITE_APP_CLIENT_ID;
const REDIRECT_URI = import.meta.env.VITE_APP_REDIRECT_URI_URL;

interface AuthParams {
  state: string;
  nonce: string;
}

export const beginAuth = ({ state, nonce }: AuthParams) => {
  if (!API_AUTH || !CLIENT_ID || !REDIRECT_URI) {
    throw new Error(
      "Faltan variables de entorno necesarias para la autenticación",
    );
  }

  const params = qs.stringify({
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    response_type: "code",
    scope: "openid",
    state,
    nonce,
  });

  const authUrl = `${API_AUTH}/auth?${params}`;
  console.log("Iniciando autenticación OneLogin:", authUrl);

  window.location.assign(authUrl);
};

