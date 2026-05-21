import * as Yup from "yup";

export const supplierCreateSchema = Yup.object({
  name: Yup.string()
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]*$/, "El nombre solo debe contener letras y espacios.")
    .max(255, "El nombre no puede exceder 255 caracteres."),

  lastnames: Yup.string()
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]*$/, "Los apellidos solo deben contener letras y espacios.")
    .max(255, "Los apellidos no pueden exceder 255 caracteres."),

  document_type: Yup.number()
    .min(1, "El tipo de documento es obligatorio.")
    .required("El tipo de documento es obligatorio."),

  document_number: Yup.string()
    .required("El número de documento es obligatorio.")
    .matches(/^[0-9]+$/, "El número de documento solo puede contener dígitos.")
    .test("documento-valido", "Número de documento no válido.", function (value) {
      const type = this.parent.document_type;

      if (!value) return false;

      switch (type) {
        case 1: // DNI peruano
          return value.length === 8;
        case 2: // Pasaporte
          return value.length >= 6 && value.length <= 9;
        case 3: // Carné de Extranjería
          return value.length >= 9 && value.length <= 12;
        case 6: // RUC
          return value.length === 11;
        default:
          return false;
      }
    }),

  phone: Yup.string()
    .matches(/^[0-9]{6,15}$/, "El número de teléfono debe contener solo dígitos (mínimo 6 y máximo 15).")
    .nullable(),

  email: Yup.string()
    .email("El correo electrónico no es válido.")
    .nullable(),

  address: Yup.string()
    .max(500, "La dirección no puede exceder 500 caracteres.")
    .nullable(),

  district_ids: Yup.array()
    .of(Yup.number().positive().integer())
    .nullable(),

  product_ids: Yup.array()
    .of(Yup.number().positive().integer())
    .nullable(),

  is_credit: Yup.boolean()
    .nullable(),

  dispatch_time: Yup.string()
    .max(50, "El tiempo de atención no puede exceder 50 caracteres.")
    .nullable(),

  status: Yup.boolean()
    .nullable(),
});
