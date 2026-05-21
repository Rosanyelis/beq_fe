import React from "react";
import Flatpickr from "react-flatpickr";
import { Spanish } from "flatpickr/dist/l10n/es.js";
import flatpickr from "flatpickr";

interface DatePickerFieldProps {
  label: string;
  value: Date | string | null;
  onChange: (dates: Date[] | string[], fieldName?: string) => void;
  fieldName?: string;
  options?: flatpickr.Options.Options;
  className?: string;
}

export const DatePickerField: React.FC<DatePickerFieldProps> = ({
  label,
  value,
  onChange,
  fieldName,
  options = {},
  className = "w-100 w-sm-250px w-lg-250px",
}) => {
  return (
    <div className={`${className}`}>
      <div className="form-floating">
        <Flatpickr
          value={value ?? ""}
          onChange={(dates: any) => onChange(dates, fieldName)}
          options={{
            enableTime: true,
            dateFormat: "d/m/Y",
            disableMobile: true,
            locale: Spanish,
            time_24hr: false,
            ...options, // permite sobreescribir si querés
          }}
          className="form-control form-control-solid"
        />
        <label className="text-muted fw-bold ms-4">{label}</label>
      </div>
    </div>
  );
};
