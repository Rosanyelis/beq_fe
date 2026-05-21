import React from "react";
import Flatpickr from "react-flatpickr";
import { Spanish } from "flatpickr/dist/l10n/es.js";
import flatpickr from "flatpickr";
import clsx from "clsx";
import { getIn } from "formik";

interface DatePickerFieldTextProps {
  label: string;
  name: string;
  formik: any;
  className?: string;
  options?: flatpickr.Options.Options;
  required?: boolean;
  minDate?: string | Date;
  maxDate?: string | Date;
}

export const DatePickerFieldText: React.FC<DatePickerFieldTextProps> = ({
  label,
  name,
  formik,
  className = "col-md-6",
  options = {},
  required = false,
  minDate,
  maxDate,
}) => {
  const error = getIn(formik.errors, name);
  const touched = getIn(formik.touched, name);
  const value = getIn(formik.values, name);

// 🔹 Convierte "09/10/2025" → Date(2025, 9, 9)
const normalizeDateValue = (val: string): Date | string => {
  if (!val) return "";
  const parts = val.split("/");
  if (parts.length === 3) {
    const [day, month, year] = parts;
    const parsedDate = new Date(
      Number(year),
      Number(month) - 1, // Los meses empiezan en 0
      Number(day)
    );
    return isNaN(parsedDate.getTime()) ? "" : parsedDate;
  }
  return "";
};
  const handleChange = (dates: Date[]) => {
    if (dates && dates.length > 0) {
      const date = dates[0];
      const formattedDate = date.toLocaleDateString("es-PE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
      formik.setFieldValue(name, formattedDate);
    } else {
      formik.setFieldValue(name, "");
    }
  };

  return (
    <div className={className}>
      <div className="form-floating mb-4">
        <Flatpickr
          value={normalizeDateValue(value)} // ✅ Valor normalizado
          onChange={handleChange}
          options={{
            enableTime: false,
            dateFormat: "d/m/Y",
            disableMobile: true,
            locale: Spanish,
            minDate: minDate || undefined,
            maxDate: maxDate || undefined,
            ...options,
          }}
          className={clsx("form-control form-control-solid form-control-lg", {
            "is-invalid": touched && error,
            "is-valid": touched && !error && value,
          })}
        />
        <label className="text-muted fw-bold">
          {label} {required && <span className="text-danger">*</span>}
        </label>

        {touched && error && typeof error === "string" && (
          <div className="text-danger ms-1 mt-2">{error}</div>
        )}
      </div>
    </div>
  );
};
