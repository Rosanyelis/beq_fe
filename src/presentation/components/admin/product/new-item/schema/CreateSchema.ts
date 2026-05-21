// import * as Yup from "yup";

// export const createSchema = Yup.object({
//   name: Yup.string()
//     .trim()
//     .required("El nombre es obligatorio.")
//     .max(100, "El nombre no debe superar los 100 caracteres."),

//   code: Yup.string()
//     .trim()
//     .required("El código es obligatorio.")
//     .max(50, "El código no debe superar los 50 caracteres."),

//   category_id: Yup.number()
//     .typeError("La categoría es obligatoria.")
//     .min(1, "La categoría es obligatoria.")
//     .required("La categoría es obligatoria."),

//   supplier_id: Yup.number()
//     .typeError("El proveedor es obligatorio.")
//     .min(1, "El proveedor es obligatorio.")
//     .required("El proveedor es obligatorio."),

//   unit_measure: Yup.string()
//     .trim()
//     .required("La unidad de medida es obligatoria.")
//     .max(20, "La unidad de medida no debe superar los 20 caracteres."),

//   purchase_price: Yup.number()
//     .typeError("El precio de compra debe ser un número.")
//     .required("El precio de compra es obligatorio.")
//     .min(0, "El precio de compra no puede ser negativo."),

//   reference_price: Yup.number()
//     .typeError("El precio de referencia debe ser un número.")
//     .required("El precio de referencia es obligatorio.")
//     .min(0, "El precio de referencia no puede ser negativo."),

//   description: Yup.string()
//     .trim()
//     .required("La descripción es obligatoria.")
//     .max(255, "La descripción no debe superar los 255 caracteres."),

//   status: Yup.mixed().oneOf([0, 1, true, false], "Estado no válido."),
// });
import * as Yup from "yup";

// Función helper para validar UUID
const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const createSchema = Yup.object({
  // Campos obligatorios
  code: Yup.string()
    .trim()
    .required("El código es obligatorio.")
    .max(50, "El código no debe superar los 50 caracteres."),

  name: Yup.string()
    .trim()
    .required("El nombre es obligatorio.")
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(255, "El nombre no debe superar los 255 caracteres."),

  customizable: Yup.boolean()
    .required("El campo personalizable es obligatorio."),

  cost_price: Yup.number()
    .typeError("El precio de compra debe ser un número.")
    .required("El precio de compra es obligatorio.")
    .min(0, "El precio de compra no puede ser negativo."),

  sale_price: Yup.number()
    .typeError("El precio de venta debe ser un número.")
    .required("El precio de venta es obligatorio.")
    .min(0, "El precio de venta no puede ser negativo."),

  status: Yup.mixed().oneOf([0, 1, true, false], "Estado no válido."),

  // Campos opcionales - Arrays de UUIDs
  category: Yup.array()
    .of(Yup.string().matches(uuidRegex, "Cada categoría debe ser un UUID válido."))
    .optional(),

  subcategory: Yup.array()
    .of(Yup.string().matches(uuidRegex, "Cada subcategoría debe ser un UUID válido."))
    .optional(),

  color: Yup.array()
    .of(Yup.string().matches(uuidRegex, "Cada color debe ser un UUID válido."))
    .optional(),

  material: Yup.array()
    .of(Yup.string().matches(uuidRegex, "Cada material debe ser un UUID válido."))
    .optional(),

  customization_type: Yup.array()
    .of(Yup.string().matches(uuidRegex, "Cada tipo de personalización debe ser un UUID válido."))
    .optional(),

  // Campos opcionales - Strings
  description: Yup.string()
    .trim()
    .max(2000, "La descripción no debe superar los 2000 caracteres."),

  size_or_capacity: Yup.string()
    .trim()
    .max(100, "El tamaño o capacidad no debe superar los 100 caracteres."),

  url: Yup.string()
    .trim()
    .url("Debe ser una URL válida.")
    .max(500, "La URL no debe superar los 500 caracteres."),

  // Campos opcionales - Números
  weight_grams: Yup.number()
    .nullable()
    .optional()
    .typeError("El peso debe ser un número entero.")
    .integer("El peso debe ser un número entero.")
    .min(0, "El peso no puede ser negativo."),

  production_time_days: Yup.number()
    .nullable()
    .optional()
    .typeError("El tiempo de producción debe ser un número entero.")
    .integer("El tiempo de producción debe ser un número entero.")
    .min(0, "El tiempo de producción no puede ser negativo."),

  moq: Yup.number()
    .nullable()
    .optional()
    .typeError("El MOQ debe ser un número entero.")
    .integer("El MOQ debe ser un número entero.")
    .min(1, "El MOQ debe ser mayor a 0."),

  stock: Yup.number()
    .nullable()
    .optional()
    .typeError("El stock debe ser un número entero.")
    .integer("El stock debe ser un número entero.")
    .min(0, "El stock no puede ser negativo."),

  // Campos opcionales - Arrays de números (IDs de proveedores)
  supplier: Yup.array()
    .of(Yup.number().integer("Cada proveedor debe ser un ID válido.").positive("Cada proveedor debe ser un ID válido."))
    .optional(),

  alternate_supplier: Yup.array()
    .of(Yup.number().integer("Cada proveedor alterno debe ser un ID válido.").positive("Cada proveedor alterno debe ser un ID válido."))
    .optional(),

  // Campos opcionales - Array de objetos (precios por volumen)
  volume_price: Yup.array()
    .of(
      Yup.object().shape({
        units: Yup.number()
          .required("Las unidades son obligatorias.")
          .integer("Las unidades deben ser un número entero.")
          .min(1, "Las unidades deben ser mayor a 0."),
        price: Yup.number()
          .required("El precio es obligatorio.")
          .min(0, "El precio no puede ser negativo."),
      })
    )
    .optional(),

  // Campos opcionales - Multimedia
  main_image: Yup.string()
    .trim()
    .url("Debe ser una URL válida."),

  secondary_images: Yup.array()
    .of(Yup.string().url("Cada imagen debe ser una URL válida."))
    .optional(),

  // Campos opcionales - Estado
  product_state: Yup.boolean().optional(),
});
