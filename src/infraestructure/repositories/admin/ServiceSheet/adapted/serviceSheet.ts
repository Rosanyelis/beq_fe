import { ICreateModuleRequest, IUpdateModuleRequest } from "../../../../../domain/models/admin/ServiceSheet/ModuleModel";

/**
 * Adapta los datos del formulario para enviarlos a la API
 * - Convierte arrays de UI a CSV strings
 * - Elimina campos de UI que no se envían al backend
 * - Asegura formato correcto de delivery_date (DD/MM/YYYY)
 */
export const serviceSheetAdapter = (serviceSheet: ICreateModuleRequest | IUpdateModuleRequest): Partial<ICreateModuleRequest> => {
  // CRÍTICO: Priorizar service_ids y product_ids si ya están en formato CSV (vienen desde Body.tsx)
  // Si no están, convertir desde multiple_services/multiple_products (pueden ser objetos con cantidad)
  
  let serviceIds: string | null = null;
  
  // 1. Prioridad: usar service_ids si ya está en formato CSV
  if (serviceSheet.service_ids) {
    serviceIds = serviceSheet.service_ids;
  } 
  // 2. Fallback: convertir desde multiple_services
  else if (serviceSheet.multiple_services && Array.isArray(serviceSheet.multiple_services) && serviceSheet.multiple_services.length > 0) {
    // Verificar si son objetos con cantidad o strings
    const isItemsWithQuantity = typeof serviceSheet.multiple_services[0] === 'object' && 
      serviceSheet.multiple_services[0] !== null && 'id' in serviceSheet.multiple_services[0];
    
    if (isItemsWithQuantity) {
      // Convertir items con cantidad a CSV
      const items = serviceSheet.multiple_services as Array<{ id: number; amount: number }>;
      const serviceIdsMap = new Map<number, number>();
      items.forEach((item) => {
        const id = Number(item.id);
        const amount = Math.max(1, Math.floor(item.amount || 1));
        serviceIdsMap.set(id, (serviceIdsMap.get(id) || 0) + amount);
      });
      const serviceIdsArray: string[] = [];
      serviceIdsMap.forEach((amount, id) => {
        for (let i = 0; i < amount; i++) {
          serviceIdsArray.push(String(id));
        }
      });
      serviceIds = serviceIdsArray.length > 0 ? serviceIdsArray.join(",") : null;
    } else {
      // Array de strings (compatibilidad hacia atrás)
      serviceIds = (serviceSheet.multiple_services as string[]).join(",") || null;
    }
  }

  let productIds: string | null = null;
  
  // 1. Prioridad: usar product_ids si ya está en formato CSV
  if (serviceSheet.product_ids) {
    productIds = serviceSheet.product_ids;
  } 
  // 2. Fallback: convertir desde multiple_products
  else if (serviceSheet.multiple_products && Array.isArray(serviceSheet.multiple_products) && serviceSheet.multiple_products.length > 0) {
    // Verificar si son objetos con cantidad o strings
    const isItemsWithQuantity = typeof serviceSheet.multiple_products[0] === 'object' && 
      serviceSheet.multiple_products[0] !== null && 'id' in serviceSheet.multiple_products[0];
    
    if (isItemsWithQuantity) {
      // Convertir items con cantidad a CSV
      const items = serviceSheet.multiple_products as Array<{ id: number; amount: number }>;
      const productIdsMap = new Map<number, number>();
      items.forEach((item) => {
        const id = Number(item.id);
        const amount = Math.max(1, Math.floor(item.amount || 1));
        productIdsMap.set(id, (productIdsMap.get(id) || 0) + amount);
      });
      const productIdsArray: string[] = [];
      productIdsMap.forEach((amount, id) => {
        for (let i = 0; i < amount; i++) {
          productIdsArray.push(String(id));
        }
      });
      productIds = productIdsArray.length > 0 ? productIdsArray.join(",") : null;
    } else {
      // Array de strings (compatibilidad hacia atrás)
      productIds = (serviceSheet.multiple_products as string[]).join(",") || null;
    }
  }

  // Limpiar espacios en los CSV y validar que solo contengan números
  const cleanCsv = (csv: string | null | undefined): string | null => {
    if (!csv || csv.trim() === "") return null;
    const cleaned = csv.split(",")
      .map(id => id.trim())
      .filter(id => id && /^\d+$/.test(id)) // Solo IDs numéricos
      .join(",");
    return cleaned || null;
  };

  // Construir payload solo con campos que se envían al backend según la API
  const payload: any = {};

  // Campos requeridos - Solo incluir si están definidos (para updates parciales)
  if (serviceSheet.client_id !== undefined) payload.client_id = serviceSheet.client_id;
  if (serviceSheet.store_id !== undefined) payload.store_id = serviceSheet.store_id;
  if (serviceSheet.delivery_date !== undefined) payload.delivery_date = serviceSheet.delivery_date; // Formato: DD/MM/YYYY
  if (serviceSheet.tenant_id !== undefined) payload.tenant_id = serviceSheet.tenant_id;

  // Campos opcionales - Solo incluir service_ids y product_ids si están definidos
  // IMPORTANTE: service_ids y product_ids deben ser CSV simple sin repetir IDs
  // La información de cantidad y precio va en historical_prices y historical_product_prices
  // Si solo se está actualizando el estado, no incluir estos campos
  if (serviceSheet.service_ids !== undefined || serviceSheet.multiple_services !== undefined) {
    const cleanedServiceIds = cleanCsv(serviceIds);
    // Eliminar duplicados del CSV (solo IDs únicos)
    if (cleanedServiceIds) {
      const uniqueServiceIds = [...new Set(cleanedServiceIds.split(","))].join(",");
      payload.service_ids = uniqueServiceIds || null;
    } else {
      payload.service_ids = null;
    }
  }
  
  if (serviceSheet.product_ids !== undefined || serviceSheet.multiple_products !== undefined) {
    const cleanedProductIds = cleanCsv(productIds);
    // Eliminar duplicados del CSV (solo IDs únicos)
    if (cleanedProductIds) {
      const uniqueProductIds = [...new Set(cleanedProductIds.split(","))].join(",");
      payload.product_ids = uniqueProductIds || null;
    } else {
      payload.product_ids = null;
    }
  }
  
  // Incluir historical_prices y historical_product_prices solo si están definidos
  if (serviceSheet.historical_prices !== undefined) {
    payload.historical_prices = serviceSheet.historical_prices || null;
  }
  if (serviceSheet.historical_product_prices !== undefined) {
    payload.historical_product_prices = serviceSheet.historical_product_prices || null;
  }

  // Solo incluir campos opcionales si están definidos (no undefined)
  if (serviceSheet.extra !== undefined) payload.extra = serviceSheet.extra || null;
  if (serviceSheet.extra_amount !== undefined) payload.extra_amount = serviceSheet.extra_amount || null;
  if (serviceSheet.discount !== undefined) {
    // Asegurar que discount sea string (puede ser "10%" o "50.00")
    payload.discount = serviceSheet.discount ? String(serviceSheet.discount).trim() : null;
  }
  if (serviceSheet.observations !== undefined) payload.observations = serviceSheet.observations || null;
  if (serviceSheet.is_free_delivery !== undefined) payload.is_free_delivery = serviceSheet.is_free_delivery || false;
  if (serviceSheet.technician_id !== undefined) payload.technician_id = serviceSheet.technician_id || null;
  if (serviceSheet.status_process !== undefined) payload.status_process = serviceSheet.status_process || null;

  // Para update, incluir id si existe (pero no se envía en el body, va en la URL)
  // El repositorio se encarga de ponerlo en la URL

  // NO incluir campos que no van al backend:
  // - total_price (el backend lo calcula)
  // - status_process (se establece automáticamente en COTIZANDO al crear si no se envía)
  // - multiple_services, multiple_products (solo para UI)
  // - status (se maneja automáticamente)

  return payload;
};
