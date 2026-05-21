import * as Yup from "yup";

export const userCreateSchema = Yup.object({
  name: Yup.string()
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/, "El nombre solo debe contener letras y espacios.")
    .required("El nombre es obligatorio."),

  paternal_lastname: Yup.string()
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/, "El apellido paterno solo debe contener letras y espacios.")
    .required("El apellido paterno es obligatorio."),

  maternal_lastname: Yup.string()
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/, "El apellido materno solo debe contener letras y espacios.")
    .required("El apellido materno es obligatorio."),

  document_type: Yup.string()
    .required("El tipo de documento es obligatorio."),

  document_number: Yup.string()
    .required("El número de documento es obligatorio.")
    .matches(/^[A-Za-z0-9]+$/, "El número de documento solo puede contener letras y números.")
    .test("documento-valido", "Número de documento no válido.", function (value) {
      const type = this.parent.document_type;

      if (!value) return false;

      switch (type) {
        case "1": // DNI peruano
          return value.length === 8;
        case "2": // Pasaporte
          return value.length >= 6 && value.length <= 9;
        case "3": // Carné de Extranjería
          return value.length === 9;
        case "6": // RUC
          return value.length === 11;
        default:
          return false;
      }
    }),

  email: Yup.string()
    .email("El correo electrónico no es válido.")
    .required("El correo electrónico es obligatorio."),

  direction: Yup.string()
    .required("La dirección es obligatoria."),

  phone_number: Yup.string()
    .matches(/^[0-9]{6,15}$/, "El número de teléfono debe contener solo dígitos (mínimo 6 y máximo 15).")
    .required("El número de teléfono es obligatorio."),

  date_of_birth: Yup.string()
    .required("La fecha de nacimiento es obligatoria."),

  roleIds:Yup.string()
  .required("El rol es obligatorio."),

  gender: Yup.string()
    .required("El género es obligatorio."),

  status: Yup.number()
    .required("El estado es obligatorio."),
});
