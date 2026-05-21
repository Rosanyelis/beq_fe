import * as Yup from "yup";

export const inventoryCreateSchema = Yup.object({
  inventario_tipo_origen_id: Yup.number()
    .min(1, "El tipo de origen es obligatorio.")
    .required("El tipo de origen es obligatorio."),

  inventario_tipo_documento_id: Yup.number()
    .min(1, "El tipo de documento es obligatorio.")
    .required("El tipo de documento es obligatorio."),

  inventario_documento_id: Yup.number()
    .min(1, "El documento es obligatorio.")
    .required("El documento es obligatorio."),

  articulo_id: Yup.number()
    .min(1, "El artículo es obligatorio.")
    .required("El artículo es obligatorio."),

  // supplier_id: Yup.number()
  //   .nullable()
  //   .min(1, "El proveedor es obligatorio.")
  //   .required("El proveedor es obligatorio."),

  store_id: Yup.number()
    .min(1, "La tienda es obligatoria.")
    .required("La tienda es obligatoria."),

  warehouse_id: Yup.number()
    .min(1, "El almacén es obligatorio.")
    .required("El almacén es obligatorio."),

  cantidad: Yup.number()
    .typeError("La cantidad debe ser un número.")
    .min(0, "La cantidad no puede ser negativa.")
    .required("La cantidad es obligatoria."),

  costo_unitario: Yup.number()
    .typeError("El costo unitario debe ser un número.")
    .min(0, "El costo unitario no puede ser negativo.")
    .required("El costo unitario es obligatorio."),

  // status: Yup.boolean()
  //   .required("El estado es obligatorio."),
});
