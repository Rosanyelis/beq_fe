import clsx from "clsx";
import { FieldInputProps, FormikTouched, FormikErrors, getIn, FormikValues } from "formik";

interface InputFieldProps {
  id: string;
  name: string;
  type?: string;
  label: string;
  placeholder?: string;
  formik?: {
    getFieldProps: (field: string) => FieldInputProps<any>;
    touched: FormikTouched<any>;
    errors: FormikErrors<any>;
    values: FormikValues;
    initialValues: FormikValues;
  };
  required?: boolean;
  colClass?: string;
  onKeyPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  maxLength?: number;
  minLength?: number;
  min?: number | string;
  disabled?: boolean;
  isAutoComplete?: boolean;
  isSlim?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const InputField: React.FC<InputFieldProps> = ({
  id,
  name,
  type = "text",
  label,
  placeholder,
  formik,
  required = false,
  colClass,
  onKeyPress,
  maxLength,
  minLength,
  min,
  disabled = false,
  isAutoComplete = true,
  isSlim = false,
  onChange,
}) => {
  const error = getIn(formik?.errors, name); // Obtener el error de Formik
  const touched = getIn(formik?.touched, name); // Verificar si el campo fue tocado
  // console.log(formik?.getFieldProps(name).value.length >, "dfdfsdfsfsdfsdf");
  
  return (
    <div className={colClass}>
      <div className={clsx("form-floating", !isSlim && "mb-4")}>
        <input
          id={id}
          max={maxLength}
          min={min !== undefined ? min : minLength}
          type={type}
          placeholder={placeholder}
          {...(formik ? formik.getFieldProps(name) : {})} // Usamos getFieldProps para vincular el campo con Formik
          className={clsx("form-control form-control-lg form-control-solid", {
            "is-invalid": touched && error, // Marcar como inválido si hay error
            // "is-valid": (touched && formik?.getFieldProps(name) ) && !error, // Marcar como válido si no hay error
            "is-valid": touched && !error && (formik?.getFieldProps(name).value || "").toString().trim().length > 0,
          })}
          onKeyPress={onKeyPress}
          onChange={onChange || (formik ? formik.getFieldProps(name).onChange : undefined)}
          disabled={disabled}
          autoComplete={isAutoComplete ? "on" : "off"}
        />
        <label htmlFor={id} className="col-form-label text-muted fw-bold fs-6 override-background">
          {label} {required && <span className="text-danger">*</span>}
        </label>

        {/* Mostrar mensaje de error si el campo fue tocado y tiene error */}
        {touched && error && typeof error === "string" && <div className="text-danger ms-1 mt-2">{error}</div>}
      </div>
    </div>
  );
};
