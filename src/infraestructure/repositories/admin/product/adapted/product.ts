import { ICreateModuleRequest, IUpdateModuleRequest, IVolumePrice } from "../../../../../domain/models/admin/product/ModuleModel";

// Adapta la forma del payload para enviarlo a la API
export const productAdapter = (payload: ICreateModuleRequest | IUpdateModuleRequest) => {
  // Función helper para convertir valores a number o null
  const toNumberOrNull = (value: any): number | null | undefined => {
    if (value === undefined) return undefined;
    if (value === null || value === "" || value === 0) return null;
    const num = Number(value);
    return isNaN(num) ? null : num;
  };

  // Filtrar arrays: remover valores vacíos, null, undefined y mantener solo valores válidos
  const filterArray = <T>(arr: T[] | undefined): T[] | undefined => {
    if (!arr || !Array.isArray(arr)) return undefined;
    const filtered = arr.filter((item) => item !== null && item !== undefined && item !== "");
    return filtered.length > 0 ? filtered : undefined;
  };

  // Filtrar secondary_images: remover strings vacíos y mantener solo URLs válidas
  const filterSecondaryImages = (images: string[] | undefined): string[] | undefined => {
    if (!images || !Array.isArray(images)) return undefined;
    const filtered = images.filter((img) => img && img.trim() !== "");
    return filtered.length > 0 ? filtered : undefined;
  };

  // Validar y filtrar volume_price (array de objetos)
  const validateVolumePrice = (value: IVolumePrice[] | undefined): IVolumePrice[] | undefined => {
    if (!value || !Array.isArray(value)) return undefined;
    const filtered = value.filter(
      (item) => item && typeof item === 'object' && item.units > 0 && item.price >= 0
    );
    return filtered.length > 0 ? filtered : undefined;
  };

  const adapted: any = {
    ...payload,
    // Campos numéricos opcionales
    weight_grams: toNumberOrNull(payload.weight_grams),
    production_time_days: toNumberOrNull(payload.production_time_days),
    moq: toNumberOrNull(payload.moq),
    stock: toNumberOrNull(payload.stock),
    // Campos de string opcionales - remover si están vacíos
    code: payload.code?.trim() || undefined,
    name: payload.name?.trim() || undefined,
    description: payload.description?.trim() || undefined,
    size_or_capacity: payload.size_or_capacity?.trim() || undefined,
    url: payload.url?.trim() || undefined,
    main_image: payload.main_image?.trim() || undefined,
    // Arrays de UUIDs (strings) - filtrar y mantener solo valores válidos
    category: filterArray(payload.category),
    subcategory: filterArray(payload.subcategory),
    color: filterArray(payload.color),
    material: filterArray(payload.material),
    customization_type: filterArray(payload.customization_type),
    // Arrays de números (IDs de proveedores) - filtrar y mantener solo valores válidos
    supplier: filterArray(payload.supplier),
    alternate_supplier: filterArray(payload.alternate_supplier),
    // Array de objetos (precios por volumen)
    volume_price: validateVolumePrice(payload.volume_price),
    // Filtrar secondary_images
    secondary_images: filterSecondaryImages(payload.secondary_images),
    // Campos booleanos
    customizable: payload.customizable ?? false,
    status: payload.status !== undefined ? Boolean(payload.status) : true,
    product_state: payload.product_state !== undefined ? Boolean(payload.product_state) : undefined,
  };

  // Remover campos undefined para no enviarlos
  Object.keys(adapted).forEach((key) => {
    if (adapted[key] === undefined) {
      delete adapted[key];
    }
  });

  return adapted;
};


