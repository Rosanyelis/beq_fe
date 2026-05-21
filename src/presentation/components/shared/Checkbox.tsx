import React from "react";

type CheckboxSize = "sm" | "md" | "lg";

interface CheckboxProps {
  id: string;
  name: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  value?: string;
  className?: string;
  size?: CheckboxSize; // 👈 nueva prop
}

const sizeClasses: Record<CheckboxSize, string> = {
  sm: "form-check-input-sm",
  md: "",
  lg: "form-check-input-lg",
};

export const Checkbox: React.FC<CheckboxProps> = ({
  id,
  name,
  label,
  checked,
  onChange,
  value,
  className,
  size = "md", // default
}) => {
  return (
    <div className={`form-check me-3 ${className ?? ""}`}>
      <input
        className={`form-check-input ${sizeClasses[size]}`}
        type="checkbox"
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <label className="form-check-label" htmlFor={id}>
        {label}
      </label>
    </div>
  );
};
