import { AxiosResponse } from "axios";
import Swal from "sweetalert2";
import { getAuth, setAuth, removeAuth } from "./AuthStorageService";

let isRefreshing = false;

export function setupAxios(axios: any) {
  axios.defaults.headers.Accept = "application/json";
  axios.interceptors.request.use(
    (config: { headers: { Authorization: string } }) => {
      const auth = getAuth();
      if (auth?.Jwt) {
        config.headers.Authorization = `Bearer ${auth.Jwt}`;
      }
      return config;
    },
    (err: any) => Promise.reject(err),
  );

  axios.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error: any) => {
      const originalRequest = error.config;
      const auth = getAuth();

      // Evita loops en login/refresh
      if (
        originalRequest.url.includes("/auth/login") ||
        originalRequest.url.includes("/auth/refresh-token")
      ) {
        return Promise.reject(error);
      }

      // Manejo específico para 401 (token expirado/inválido)
      if (
        error.response?.status === 401 &&
        auth?.RefreshToken &&
        !originalRequest._retry &&
        !isRefreshing
      ) {
        originalRequest._retry = true; // Evita reintentos infinitos
        isRefreshing = true;

        try {
          // Intenta refrescar el token
          const refreshResponse = await Promise.race([
            axios.post("/auth/refresh-token", {
              refreshToken: auth.RefreshToken,
            }),
            new Promise((_, reject) =>
              setTimeout(
                () => reject(new Error("Timeout al refrescar el token")),
                5000,
              ),
            ),
          ]);

          // Guarda el nuevo token
          const newAuth = {
            ...auth,
            Jwt: refreshResponse.data.token,
            RefreshToken:
              refreshResponse.data.refreshToken || auth.RefreshToken,
          };
          setAuth(newAuth);

          // Reenvía la petición original con el nuevo token
          originalRequest.headers.Authorization = `Bearer ${newAuth.Jwt}`;
          return axios(originalRequest);
        } catch (refreshError) {
          // Si falla el refresh, fuerza logout
          Swal.fire({
            title: "Sesión expirada",
            text: "Por favor, inicia sesión nuevamente.",
            icon: "error",
          }).then(() => {
            removeAuth();
            window.location.href = "/auth/login";
          });
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }

      // Otros errores 401 (sin refreshToken)
      if (error.response?.status === 401) {
        removeAuth();
        window.location.href = "/auth/login";
      }

      return Promise.reject(error);
    },
  );
}
