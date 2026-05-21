import * as Yup from "yup";
import { TABLE_OPTIONS } from "../../../../../../domain/models/admin/variableUnifere/ModuleModel";

// Extraer los valores de las tablas para la validación
const validTableNames = TABLE_OPTIONS.map((option) => option.value);

export const variableUnifereCreateSchema = Yup.object({
  table_name: Yup.string()
    .oneOf(
      validTableNames,
      `El nombre de tabla debe ser uno de: ${TABLE_OPTIONS.map((opt) => opt.name.toLowerCase()).join(", ")}`
    )
    .required("El nombre de tabla es obligatorio."),

  name: Yup.string()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(255, "El nombre no puede exceder 255 caracteres.")
    .required("El nombre es obligatorio."),

  description: Yup.string()
    .max(1000, "La descripción no puede exceder 1000 caracteres."),


  ref1: Yup.string()
    .max(255, "La referencia 1 no puede exceder 255 caracteres."),

  ref2: Yup.string()
    .max(255, "La referencia 2 no puede exceder 255 caracteres."),
});
