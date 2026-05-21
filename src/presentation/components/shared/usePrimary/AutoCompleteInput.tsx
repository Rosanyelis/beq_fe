import React, { useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom";
import { ID } from "../../../../_metronic/helpers";
interface Option {
  value: ID;
  name: string;
}

interface SelectInputProps {
  options: Option[];
  label: string;
  value: Option; // Un solo estado combinado
  onChange: React.Dispatch<React.SetStateAction<Option>>;
  disabled?: boolean;
  className?: string;
  required?: boolean;
}

export const AutoCompleteInput: React.FC<SelectInputProps> = ({
  options,
  label,
  value,
  onChange,
  disabled = false,
  className = "w-100 w-sm-250px w-lg-250px",
  required = false,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isModeDark, setIsModeDark] = useState(false);
  const [inputValue, setInputValue] = useState(value?.name || "");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLUListElement>(null);
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
  });

  // Detectar modo oscuro
  useEffect(() => {
    const themeMode = localStorage.getItem("kt_theme_mode_value");
    setIsModeDark(themeMode === "dark");
  }, [isDropdownOpen]);

  // Sincronizar input cuando cambia el valor externo
  useEffect(() => {
    // Si value es null o no tiene valor, considerar que no hay valor seleccionado
    if (value === null || value === undefined || value?.value === null || value?.value === undefined) {
      setInputValue("");
    } else {
      setInputValue(value?.name || "");
    }
  }, [value]);

  // Abrir el dropdown al hacer focus
  const handleFocus = () => {
    if (inputRef.current) {
      const rect = inputRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width,
      });
    }
    setIsDropdownOpen(true);
  };

  // Filtrar opciones
  const filteredOptions = options.filter((option) => option.name.toLowerCase().includes(inputValue.toLowerCase()));

  // Seleccionar opción
  const handleSelect = (option: Option) => {
    onChange(option);
    setInputValue(option.name);
    setIsDropdownOpen(false);
  };

  // Limpiar selección
  const handleClear = () => {
    if (disabled) return;
    onChange({ value: null, name: "" });
    setInputValue("");
  };

  // Manejar cambios de texto
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    if (val.trim() === "") onChange({ value: "", name: "" });
  };

  // Cerrar si el clic es fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (containerRef.current?.contains(target) || dropdownRef.current?.contains(target)) {
        return;
      }
      setIsDropdownOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const dropdown = isDropdownOpen && (
    <ul
      ref={dropdownRef}
      className="dropdown-list"
      style={{
        position: "absolute",
        top: dropdownPosition.top,
        left: dropdownPosition.left,
        width: dropdownPosition.width,
        maxHeight: "200px",
        overflowY: "auto",
        backgroundColor: isModeDark ? "#1f1f1f" : "#fff",
        border: "1px solid #ccc",
        borderRadius: "5px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        zIndex: 2147483647,
        padding: "0",
      }}
    >
      {filteredOptions.length > 0 ? (
        filteredOptions.map((option) => (
          <li
            key={option.value}
            className="dropdown-item AutoCompleteInput-hover"
            onClick={() => handleSelect(option)}
            style={{
              padding: "8px",
              cursor: "pointer",
              borderBottom: "1px solid #f0f0f0",
            }}
          >
            {option.name}
          </li>
        ))
      ) : (
        <li className="dropdown-item text-muted" style={{ padding: "8px" }}>
          No hay coincidencias
        </li>
      )}
    </ul>
  );

  return (
    <div ref={containerRef} className={` position-relative ${className}`}>
      <div className="form-floating">
        <input
          ref={inputRef}
          type="text"
          className="form-control form-control-solid form-control-lg fw-bold text-muted cursor-pointer"
          id="selectInput"
          aria-label={label}
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          placeholder={label}
          autoComplete="off"
          disabled={disabled}
        />
        <label htmlFor="selectInput" className="col-form-label text-muted fw-bold fs-6 override-background">
          {label} {required && <span className="text-danger">*</span>}
        </label>

        {( value?.value !== null && value?.value?.toString()?.trim() !== "" ) && (
          <button
            type="button"
            className="btn btn-link text-muted position-absolute end-0 top-50 translate-middle-y"
            onClick={handleClear}
            style={{
              backgroundColor: "transparent",
              border: "none",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            <i className="bi bi-x-circle"></i>
          </button>
        )}
      </div>

      {ReactDOM.createPortal(dropdown, document.body)}
    </div>
  );
};
