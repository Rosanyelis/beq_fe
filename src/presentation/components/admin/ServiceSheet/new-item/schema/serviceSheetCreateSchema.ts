import * as Yup from "yup";

export const serviceSheetCreateSchema = Yup.object({
  client_id: Yup.number()
    .min(1, "Cliente es obligatorio")
    .required("Cliente es obligatorio"),

  // Servicios es obligatorio - debe tener al menos un servicio
  // Soporta tanto arrays de strings como arrays de objetos con cantidad {id: number, amount: number}
  multiple_services: Yup.array()
    .of(
      Yup.mixed().test(
        "is-valid-service-item",
        "Cada servicio debe ser un string o un objeto con id y amount",
        function (value) {
          // Aceptar strings
          if (typeof value === "string") {
            return value !== "" && value !== null && value !== undefined;
          }
          // Aceptar objetos {id, amount}
          if (typeof value === "object" && value !== null) {
            return (
              typeof (value as any).id !== "undefined" &&
              typeof (value as any).amount !== "undefined" &&
              !isNaN(Number((value as any).id)) &&
              Number((value as any).id) > 0 &&
              !isNaN(Number((value as any).amount)) &&
              Number((value as any).amount) > 0
            );
          }
          return false;
        }
      )
    )
    .min(1, "Debe seleccionar al menos un servicio")
    .required("Servicios es obligatorio"),

  // Campos opcionales
  store_id: Yup.number()
    .nullable()
    .transform((value, originalValue) => originalValue === "" ? null : value),

  delivery_date: Yup.string()
    .required("Fecha de entrega es obligatoria")
    .test(
      "date-format",
      "La fecha debe tener el formato dd/mm/yyyy",
      function (value) {
        if (!value || value.trim() === "") {
          return false;
        }
        // Validar formato dd/mm/yyyy
        const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
        if (!dateRegex.test(value)) {
          return false;
        }
        const [, day, month, year] = value.match(dateRegex) || [];
        const date = new Date(Number(year), Number(month) - 1, Number(day));
        // Verificar que la fecha es válida y que los componentes coinciden
        return (
          date.getDate() === Number(day) &&
          date.getMonth() === Number(month) - 1 &&
          date.getFullYear() === Number(year)
        );
      }
    )
    .test(
      "date-not-past",
      "La fecha de entrega no puede ser menor a la fecha actual",
      function (value) {
        if (!value || value.trim() === "") {
          return true; // El test de required ya maneja esto
        }
        // Validar formato dd/mm/yyyy
        const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
        if (!dateRegex.test(value)) {
          return true; // El test de formato ya maneja esto
        }
        const [, day, month, year] = value.match(dateRegex) || [];
        const selectedDate = new Date(Number(year), Number(month) - 1, Number(day));
        
        // Obtener la fecha actual sin hora (solo fecha)
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        selectedDate.setHours(0, 0, 0, 0);
        
        // La fecha debe ser mayor o igual a hoy
        return selectedDate >= today;
      }
    ),
  // Productos opcionales - soporta tanto arrays de strings como arrays de objetos con cantidad
  multiple_products: Yup.array()
    .of(
      Yup.mixed().test(
        "is-valid-product-item",
        "Cada producto debe ser un string o un objeto con id y amount",
        function (value) {
          // Aceptar strings
          if (typeof value === "string") {
            return value !== "" && value !== null && value !== undefined;
          }
          // Aceptar objetos {id, amount}
          if (typeof value === "object" && value !== null) {
            return (
              typeof (value as any).id !== "undefined" &&
              typeof (value as any).amount !== "undefined" &&
              !isNaN(Number((value as any).id)) &&
              Number((value as any).id) > 0 &&
              !isNaN(Number((value as any).amount)) &&
              Number((value as any).amount) > 0
            );
          }
          return false;
        }
      )
    )
    .nullable(),
  
  extra: Yup.string().nullable(),

  extra_amount: Yup.number()
    .nullable()
    .test(
      "extra-amount-required",
      "Monto Extra es requerido si hay descripción extra",
      function (value) {
        const extra = this.parent.extra;
        // Si hay descripción extra, el monto debe ser al menos 0 (permitir 0)
        if (extra && extra.trim() !== "") {
          return value !== null && value !== undefined && value >= 0;
        }
        return true; // Si no hay extra, el campo es opcional
      }
    ),

  product_ids: Yup.string().nullable(),
  technician_id: Yup.number().nullable(),
  observations: Yup.string().nullable(),
  
  discount: Yup.string()
    .nullable()
    .test(
      "discount-format",
      "El descuento debe ser un porcentaje (ej: 10%) o un monto fijo (ej: 50.00)",
      function (value) {
        if (value === null || value === undefined || value === "") {
          return true;
        }
        const strValue = String(value).trim();
        // Puede ser porcentaje: "10%" o monto fijo: "50.00"
        const isPercentage = /^\d+(\.\d+)?%$/.test(strValue);
        const isFixedAmount = /^\d+(\.\d{1,2})?$/.test(strValue);
        return isPercentage || isFixedAmount;
      }
    ),

  is_free_delivery: Yup.boolean().nullable(),
  status_process: Yup.string().nullable(),
});
