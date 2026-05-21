import * as Yup from "yup";

export const serviceCreateSchema = Yup.object({
  name: Yup.string()
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s\-_]+$/, "El nombre del servicio solo debe contener letras, números, espacios, guiones y guiones bajos.")
    .required("El nombre del servicio es obligatorio."),

  description: Yup.string()
    .required("La descripción es obligatoria.")
    .min(10, "La descripción debe tener al menos 10 caracteres.")
    .max(500, "La descripción no puede exceder 500 caracteres."),

  price: Yup.number()
    .min(0.01, "El precio debe ser mayor a 0.")
    .required("El precio es obligatorio."),

  duration_minutes: Yup.number()
    .min(1, "La duración debe ser al menos 1 minuto.")
    .max(1440, "La duración no puede exceder 24 horas (1440 minutos).")
    .required("La duración es obligatoria."),

  category: Yup.string()
    // .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/, "La categoría solo debe contener letras y espacios.")
    .required("La categoría es obligatoria."),

  status: Yup.boolean()
    .required("El estado es obligatorio."),
});
