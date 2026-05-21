import * as Yup from "yup";

export const clientCreateSchema = Yup.object({
  name: Yup.string()
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]*$/, "El nombre solo debe contener letras y espacios."),

  lastnames: Yup.string()
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]*$/, "Los apellidos solo deben contener letras y espacios."),

  document_type: Yup.number()
    .min(1, "El tipo de documento es obligatorio.")
    .required("El tipo de documento es obligatorio."),

  document_number: Yup.string()
    .required("El número de documento es obligatorio.")
    .matches(/^[A-Za-z0-9]+$/, "El número de documento solo puede contener letras y números.")
    .test("documento-valido", "Número de documento no válido.", function (value) {
      const type = this.parent.document_type;

      if (!value) return false;

      switch (type) {
        case 1: // DNI peruano
          return value.length === 8;
        case 2: // Pasaporte
          return value.length >= 6 && value.length <= 9;
        case 3: // Carné de Extranjería
          return value.length === 9;
        case 6: // RUC
          return value.length === 11;
        default:
          return false;
      }
    }),

  phone: Yup.string()
    .matches(/^[0-9]{6,15}$/, "El número de teléfono debe contener solo dígitos (mínimo 6 y máximo 15)."),

  email: Yup.string()
    .email("El correo electrónico no es válido."),

  sector_id: Yup.number()
    .nullable()
    .transform((value, originalValue) => originalValue === "" ? null : value),

  source_id: Yup.number()
    .nullable()
    .transform((value, originalValue) => originalValue === "" ? null : value),

  is_vip: Yup.boolean(),

  is_lead: Yup.boolean(),

  is_third_party: Yup.boolean(),

  status: Yup.boolean(),
});
