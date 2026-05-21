import clsx from "clsx";
import { FieldInputProps, FormikTouched, FormikErrors, getIn } from "formik";
import { ID } from "../../../_metronic/helpers";

interface SelectFieldProps {
  id: string;
  name: string;
  label: string;
  formik?: {
    getFieldProps: (field: string) => FieldInputProps<any>;
    touched: FormikTouched<any>;
    errors: FormikErrors<any>;
  };
  required?: boolean;
  options: { value: string | number | ID; label: string }[];
  colClass?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  id,
  name,
  label,
  formik,
  required = false,
  options,
  colClass,
  onChange,
  disabled = false,
}) => {
  const error = getIn(formik?.errors, name);
  const touched = getIn(formik?.touched, name);
  const isErrorString = typeof error === "string";

  return (
    <div className={colClass}>
      <div className="form-floating mb-4">
        <style>
          {`
          .override-background::after {
            background-color: transparent !important; /* Elimina el fondo */
          }
        `}
        </style>
        <select
          id={id}
          {...(formik ? formik.getFieldProps(name) : {})}
          className={clsx(
            "form-select form-select-solid form-select-lg fw-bold",
            // { "is-invalid": touched && isErrorString },
            // { "is-valid": touched && !error }
          )}
          onChange={(e) => {
            formik?.getFieldProps(name).onChange(e);
            onChange?.(e.target.value);
          }}
          disabled={disabled}
        >
          <option className="text-muted" value="" hidden>
            Seleccione {label}
          </option>
          {options.length === 0 ? (
            <option disabled>No hay datos</option>
          ) : (
            options.map((option) => (
              <option key={option.value} value={option.value?.toString()}>
                {option.label}
              </option>
            ))
          )}
        </select>
        <label htmlFor={id} className="col-form-label text-muted fw-bold fs-6 override-background">
          {label} {required && <span className="text-danger">*</span>}
        </label>
        {touched && isErrorString && <div className="text-danger ms-5 mt-2">{error}</div>}
      </div>
    </div>
  );
};
