const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:4700/api";
export const URLS = {
  // TODO: Verificar con el backend el endpoint correcto para el reporte financiero
  // El endpoint /reports/financial no existe según la documentación
  // Posibles alternativas: /finance/report, /finance/transaction/balance, etc.
  FINANCIAL: `${API_URL}/reports/find/financial`, // ⚠️ ENDPOINT NO VERIFICADO - NO EXISTE EN DOCUMENTACIÓN
  SALES: `${API_URL}/reports/find/sales`,
  TOP_PRODUCTS: `${API_URL}/reports/find/products/top`,
  TOP_SERVICES: `${API_URL}/reports/find/services/top`,
  TOP_CLIENTS: `${API_URL}/reports/find/clients/top`,
  INVENTORY: `${API_URL}/reports/find/inventory`,
};

