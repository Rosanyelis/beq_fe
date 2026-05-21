const API_URL = import.meta.env.VITE_APP_API_URL;

export const URLS = {
  // ========================================================================
  // RUTAS PRINCIPALES DE INVENTARIO
  // ========================================================================
  DISABLE: `${API_URL}/inventory/disable-inventory`,
  DISABLE_BATCH: `${API_URL}/inventory/disable-inventories`,
  GET_INVENTORY_BY_ID: `${API_URL}/inventory/find`,
  // Registro de documentos e inventarios
  REGISTRO_DOCUMENTO_MANUAL: `${API_URL}/inventory/registro-documento-manual`,
  REGISTRO_INVENTARIO: `${API_URL}/inventory/registro-inventario`,
  REGISTRO_INVENTARIOS: `${API_URL}/inventory/registro-inventarios`,

  // Consultas principales
  GET_ALL: `${API_URL}/inventory/getAll`,
  GET_TIPO_DOCUMENTO: `${API_URL}/inventory/getTipoDocumento`,
  GET_TIPO_OPERACION: `${API_URL}/inventory/getTipoOperacion`,
  GET_TIPO_ORIGEN: `${API_URL}/inventory/getTipoOrigen`,
  GET_PRODUCTS: `${API_URL}/inventory/getProducts`,

  // Reportes
  REPORTE_KARDEX: `${API_URL}/inventory/reporte-kardex`,
  ESTADO_ACTUAL: `${API_URL}/inventory/estado-actual`,
  HISTORIAL: `${API_URL}/inventory/historial`,
  EXPORT_REPORT: `${API_URL}/inventory/getAll/export`,

  // ========================================================================
  // RUTAS DE CIERRE DE MES
  // ========================================================================
  CIERRE_MES: `${API_URL}/inventory/cierre-mes`,
  APERTURA_MES: `${API_URL}/inventory/apertura-mes`,
  ESTADO_MESES: `${API_URL}/inventory/estado-meses`,

  // ========================================================================
  // RUTAS DE CRUD PARA TIPOS DE DOCUMENTO
  // ========================================================================
  TIPO_DOCUMENTO_CREATE: `${API_URL}/inventory/tipo-documento/create`,
  TIPO_DOCUMENTO_UPDATE: `${API_URL}/inventory/tipo-documento/update`,
  TIPO_DOCUMENTO_DELETE: `${API_URL}/inventory/tipo-documento/delete`,
  TIPO_DOCUMENTO_LIST: `${API_URL}/inventory/tipo-documento/list`,
  TIPO_DOCUMENTO_FIND: `${API_URL}/inventory/tipo-documento/find`,

  // ========================================================================
  // RUTAS DE CRUD PARA TIPOS DE OPERACIÓN
  // ========================================================================
  TIPO_OPERACION_CREATE: `${API_URL}/inventory/tipo-operacion/create`,
  TIPO_OPERACION_UPDATE: `${API_URL}/inventory/tipo-operacion/update`,
  TIPO_OPERACION_DELETE: `${API_URL}/inventory/tipo-operacion/delete`,
  TIPO_OPERACION_LIST: `${API_URL}/inventory/tipo-operacion/list`,
  TIPO_OPERACION_FIND: `${API_URL}/inventory/tipo-operacion/find`,

  // ========================================================================
  // RUTAS DE CRUD PARA TIPOS DE ORIGEN
  // ========================================================================
  TIPO_ORIGEN_CREATE: `${API_URL}/inventory/tipo-origen/create`,
  TIPO_ORIGEN_UPDATE: `${API_URL}/inventory/tipo-origen/update`,
  TIPO_ORIGEN_DELETE: `${API_URL}/inventory/tipo-origen/delete`,
  TIPO_ORIGEN_LIST: `${API_URL}/inventory/tipo-origen/list`,
  TIPO_ORIGEN_FIND: `${API_URL}/inventory/tipo-origen/find`,

  // ========================================================================
  // RUTAS DE UTILIDADES
  // ========================================================================
  HEALTH: `${API_URL}/inventory/health`,
  CONFIG: `${API_URL}/inventory/config`,
};
