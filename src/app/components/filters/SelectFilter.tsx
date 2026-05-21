import React from 'react';

interface SelectFilterProps {
  id: string;
  ariaLabel: string;
  defaultValue: string;
  options: { value: string; label: string }[];
  label: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const SelectFilter: React.FC<SelectFilterProps> = ({
  id,
  ariaLabel,
  defaultValue,
  options,
  label,
  onChange,
}) => {
  return (
    <div className="form-floating">
      <select
        className="form-select form-select-solid form-select-lg fw-bold text-muted"
        id={id}
        aria-label={ariaLabel}
        defaultValue={defaultValue}
        onChange={onChange}
      >
        <option hidden>Seleccione {ariaLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <label htmlFor={id} className="col-form-label text-muted fw-bold fs-6 override-background">
        {label}
      </label>
    </div>
  );
};

export default SelectFilter;