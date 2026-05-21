import clsx from "clsx";
import { FieldInputProps, FormikTouched, FormikErrors } from "formik";
import { FC } from "react";

interface FormValues {
  [key: string]: string;
}

interface FormikField {
  getFieldProps: (field: string) => FieldInputProps<string>;
  touched: FormikTouched<FormValues>;
  errors: FormikErrors<FormValues>;
}

interface InputFieldProps {
  label: string;
  type: string;
  name: string;
  placeholder?: string;
  formik: FormikField;
  id?: string;
  autoComplete?: string;
  additionalClass?: string;
}

export const InputField: FC<InputFieldProps> = ({
  label,
  type,
  name,
  placeholder = "",
  formik,
  id = `floating${name}`,
  autoComplete = "on",
  additionalClass = "",
}) => {
  const errorMessage =
    formik.touched[name] && typeof formik.errors[name] === "string"
      ? formik.errors[name]
      : null;

  return (
    <div className={`fv-row mb-4 ${additionalClass}`}>
      
      <div className="form-floating">
        <input
          type={type}
          placeholder={placeholder}
          {...formik.getFieldProps(name)}
          className={clsx(
            "form-control form-control-sm bg-transparent text-secondary",
            { "is-invalid": formik.touched[name] && formik.errors[name] },
            { "is-valid": formik.touched[name] && !formik.errors[name] }
          )}
          id={id}
          autoComplete={autoComplete}
        />
        <label htmlFor={id} className="fs-6 fw-bolder text-gray-500 override-background">
          {label}
        </label>
      </div>
      {errorMessage && (
        <div className="fv-plugins-message-container">
          <div className="fv-help-block text-danger">
            <span role="alert">{errorMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
};
