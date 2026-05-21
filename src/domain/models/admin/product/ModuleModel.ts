// NOTA cada interfaz para una peticion debe tener interfaz de salida y respuesta

import { ID } from "../../../../_metronic/helpers";

// Interfaz para precios por volumen
export interface IVolumePrice {
  units: number; // Número de unidades (debe ser > 0)
  price: number; // Precio para ese volumen (debe ser >= 0)
}

// Interfaces para objetos con id y name (usadas en respuestas de la API)
export interface ICategoryItem {
  id: string;
  name: string;
}

export interface IColorItem {
  id: string;
  name: string;
}

export interface IMaterialItem {
  id: string;
  name: string;
}

export interface ICustomizationTypeItem {
  id: string;
  name: string;
}

export interface ISupplierItem {
  id: number;
  name: string;
}

// Interfaz principal del producto
export interface IModule {
  // --- Identificación básica ---
  id: number; // ID único del producto
  code: string; // Código único del producto (Ej: T01, M05, I12)
  name: string; // Nombre del producto
  tenant_id: number; // ID del tenant (se obtiene del token)

  // --- Descripción ---
  description?: string; // Descripción detallada del producto
  category?: string[] | ICategoryItem[]; // Array de UUIDs o objetos con id y name de categorías - Referencia a admin_type_category_product
  subcategory?: string[] | ICategoryItem[]; // Array de UUIDs o objetos con id y name de subcategorías - Referencia a admin_type_category_product

  // --- Especificaciones técnicas ---
  color?: string[] | IColorItem[]; // Array de UUIDs o objetos con id y name de colores - Referencia a admin_type_color
  size_or_capacity?: string; // Talla, tamaño, capacidad, medidas
  weight_grams?: number; // Peso en gramos
  material?: string[] | IMaterialItem[]; // Array de UUIDs o objetos con id y name de materiales - Referencia a admin_type_material
  customization_type?: string[] | ICustomizationTypeItem[]; // Array de UUIDs o objetos con id y name de tipos de personalización - Referencia a admin_type_customization_type
  customizable: boolean; // Indica si el producto es personalizable
  url?: string; // URL del producto, ficha, catálogo, etc.

  // --- Relación con Proveedores / Producción ---
  supplier?: number[] | ISupplierItem[]; // Array de IDs o objetos con id y name de proveedores principales - Referencia a tabla supplier
  alternate_supplier?: number[] | ISupplierItem[]; // Array de IDs o objetos con id y name de proveedores alternos - Referencia a tabla supplier
  production_time_days?: number; // Tiempo de producción en días
  moq?: number; // Mínimo de compra (Minimum Order Quantity)
  stock?: number; // Stock disponible

  // --- Costos y Precios ---
  cost_price: number; // Precio de compra
  sale_price: number; // Precio de venta estándar
  volume_price?: IVolumePrice[]; // Array de objetos con precios por volumen

  // --- Multimedia ---
  main_image?: string; // URL o ruta de la imagen principal
  secondary_images?: string[]; // Array de URLs o rutas de imágenes secundarias

  // --- Estado ---
  status: boolean; // Estado activo/inactivo
  product_state?: boolean; // Estado del producto (boolean)

  // --- Campos de auditoría ---
  is_deleted: boolean; // Indica si está eliminado lógicamente
  created_date: Date; // Fecha de creación
  created_by?: number | null; // Usuario que creó
  updated_date?: Date | null; // Fecha de última actualización
  updated_by?: number | null; // Usuario que actualizó
}

// Petición de lista (query serializada)
export interface IListModuleQueryRequest {
  query: string;
}

// Item para la tabla/listado
export interface IListItem extends IModule {
  status_name?: string; // Nombre del estado (Activo/Inactivo)
  category_name?: string; // Nombre de categoría para UI
  price?: number; // Precio del módulo de inventario (último costo final unitario)
  current_price?: number; // Precio actual desde el inventario (para with-prices)
  historical_amount?: number; // Precio histórico de la hoja de servicio (para with-prices)
}

// Respuesta de la consulta de lista de items (la API devuelve data con paginación)
export interface IListModuleQueryResponse {
  data: IListItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  totalCount?: number; // Compatibilidad con código existente
}

// Petición de creación
export interface ICreateModuleRequest {
  // --- Campos obligatorios ---
  code: string; // Código único del producto (Máximo 50 caracteres)
  name: string; // Nombre del producto (Entre 2 y 255 caracteres)
  customizable: boolean; // Indica si el producto es personalizable (default: false)
  cost_price: number; // Precio de compra (Debe ser mayor o igual a 0)
  sale_price: number; // Precio de venta estándar (Debe ser mayor o igual a 0)
  status: boolean; // Estado activo/inactivo (default: true)

  // --- Identificación y Descripción (opcionales) ---
  description?: string; // Descripción detallada (Máximo 2000 caracteres)
  category?: string[]; // Array de UUIDs de categorías - Referencia a admin_type_category_product
  subcategory?: string[]; // Array de UUIDs de subcategorías - Referencia a admin_type_category_product

  // --- Especificaciones Técnicas (opcionales) ---
  color?: string[]; // Array de UUIDs de colores - Referencia a admin_type_color
  size_or_capacity?: string; // Talla, tamaño, capacidad, medidas (Máximo 100 caracteres)
  weight_grams?: number | null; // Peso en gramos (Número entero mayor o igual a 0)
  material?: string[]; // Array de UUIDs de materiales - Referencia a admin_type_material
  customization_type?: string[]; // Array de UUIDs de tipos de personalización - Referencia a admin_type_customization_type
  url?: string; // URL del producto (Debe ser una URL válida)

  // --- Relación con Proveedores / Producción (opcionales) ---
  supplier?: number[]; // Array de IDs de proveedores principales - Referencia a tabla supplier
  alternate_supplier?: number[]; // Array de IDs de proveedores alternos - Referencia a tabla supplier
  production_time_days?: number | null; // Tiempo de producción en días (Número entero mayor o igual a 0)
  moq?: number | null; // Mínimo de compra (Número entero mayor a 0)
  stock?: number | null; // Stock disponible (Número entero mayor o igual a 0)

  // --- Costos y Precios (opcionales) ---
  volume_price?: IVolumePrice[]; // Array de objetos con precios por volumen

  // --- Multimedia (opcionales) ---
  main_image?: string; // URL o ruta de la imagen principal
  secondary_images?: string[]; // Array de URLs o rutas de imágenes secundarias

  // --- Estado (opcional) ---
  product_state?: boolean; // Estado del producto (boolean)
}

// Respuesta de creación: la API retorna el ID creado (number)
export type ICreateModuleResponse = number;

// Petición de actualización (todos los campos opcionales excepto id)
export interface IUpdateModuleRequest {
  id: number; // ID único del producto (obligatorio)

  // --- Identificación y Descripción (opcionales) ---
  code?: string; // Código único del producto
  name?: string; // Nombre del producto
  category?: string[]; // Array de UUIDs de categorías
  description?: string; // Descripción detallada
  subcategory?: string[]; // Array de UUIDs de subcategorías

  // --- Especificaciones Técnicas (opcionales) ---
  color?: string[]; // Array de UUIDs de colores
  size_or_capacity?: string; // Talla, tamaño, capacidad, medidas
  weight_grams?: number | null; // Peso en gramos
  material?: string[]; // Array de UUIDs de materiales
  customization_type?: string[]; // Array de UUIDs de tipos de personalización
  customizable?: boolean; // Indica si el producto es personalizable
  url?: string; // URL del producto

  // --- Relación con Proveedores / Producción (opcionales) ---
  supplier?: number[]; // Array de IDs de proveedores principales
  alternate_supplier?: number[]; // Array de IDs de proveedores alternos
  production_time_days?: number | null; // Tiempo de producción en días
  moq?: number | null; // Mínimo de compra
  stock?: number | null; // Stock disponible

  // --- Costos y Precios (opcionales) ---
  cost_price?: number; // Precio de compra
  sale_price?: number; // Precio de venta estándar
  volume_price?: IVolumePrice[]; // Array de objetos con precios por volumen

  // --- Multimedia (opcionales) ---
  main_image?: string; // URL o ruta de la imagen principal
  secondary_images?: string[]; // Array de URLs o rutas de imágenes secundarias

  // --- Estado (opcionales) ---
  status?: boolean; // Estado activo/inactivo
  product_state?: boolean; // Estado del producto (boolean)
}

// Respuesta de actualización: string plano según especificación
export type IUpdateModuleResponse = string;

// Petición de batch disable (usa ids)
export interface IDeleteModuleRequest {
  ids: ID[];
}

// Respuesta de batch disable (estructura estándar del backend)
export interface IDeleteModuleResponse {
  status: boolean;
}

// Petición para obtener por ID
export interface IGetModuleByIdRequest {
  id: ID;
}

// Respuesta de obtener por ID
export interface IGetModuleByIdResponse extends IModule {}

// Petición para deshabilitar/habilitar por ID
export interface IDisableByIdRequest {
  id: ID;
}

// Respuesta de deshabilitar/habilitar por ID
export interface IDisableByIdResponse {
  status: boolean;
}

// Valores iniciales para el formulario de creación
export const productCreateInitValues: ICreateModuleRequest = {
  code: "",
  name: "",
  customizable: false,
  cost_price: 0,
  sale_price: 0,
  status: true,
  description: "",
  category: [],
  subcategory: [],
  color: [],
  size_or_capacity: "",
  weight_grams: null,
  material: [],
  customization_type: [],
  url: "",
  supplier: [],
  alternate_supplier: [],
  production_time_days: null,
  moq: null,
  stock: null,
  volume_price: [],
  main_image: "",
  secondary_images: [],
  product_state: undefined,
};
