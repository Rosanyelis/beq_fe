
// import { FormikProps } from "formik";
// import React, { ChangeEvent, CSSProperties, FC, useState, useEffect, useRef } from "react";

// type SelectSize = "sm" | "md" | "lg";

// interface Option {
//   name: string;
//   value: string;
// }

// interface SelectMultipleProps {
//   name: string;
//   label?: string;
//   size?: SelectSize;
//   options: Option[]; // ← ahora recibe objetos { name, value }
//   IsMultiple?: boolean;
//   formik: FormikProps<any>;
//   className?: string;
// }

// const sizeStyles: Record<SelectSize, React.CSSProperties> = {
//   sm: {
//     fontSize: "1rem",
//     borderBottom: "1px solid var(--border-color-bottom)",
//     padding: "0.375rem 0",
//     color: "var(--text-color)",
//   },
//   md: {
//     fontSize: "1.20rem",
//     borderBottom: "2.5px solid var(--border-color-bottom)",
//     padding: "0.5rem 0",
//     color: "var(--text-color)",
//     fontWeight: "semibold",
//   },
//   lg: {
//     fontSize: "1.5rem",
//     borderBottom: "2.5px solid var(--border-color-bottom)",
//     padding: "0.75rem 0",
//     fontWeight: "semibold",
//     color: "var(--text-color)",
//   },
// };

// const SelectMultiple: FC<SelectMultipleProps> = ({
//   name,
//   label,
//   size = "md",
//   options,
//   IsMultiple = false,
//   formik,
//   className,
// }) => {
//   // Asegurar que value sea siempre un array válido para múltiple o string para simple
//   const rawValue = formik.values[name];
//   const value = IsMultiple 
//     ? (Array.isArray(rawValue) ? rawValue.filter(v => v !== "" && v !== null) : [])
//     : (rawValue || "");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isModeDark, setIsModeDark] = useState(false);
//   const selectRef = useRef<HTMLSelectElement>(null);
//   const skipSyncRef = useRef(false);

//   // Detectar modo oscuro
//   useEffect(() => {
//     const themeMode = localStorage.getItem("kt_theme_mode_value");
//     setIsModeDark(themeMode === "dark");
    
//     // Escuchar cambios en el tema
//     const handleStorageChange = () => {
//       const currentTheme = localStorage.getItem("kt_theme_mode_value");
//       setIsModeDark(currentTheme === "dark");
//     };
    
//     window.addEventListener("storage", handleStorageChange);
    
//     // También verificar periódicamente por si cambia sin evento storage
//     const interval = setInterval(() => {
//       const currentTheme = localStorage.getItem("kt_theme_mode_value");
//       setIsModeDark(currentTheme === "dark");
//     }, 500);
    
//     return () => {
//       window.removeEventListener("storage", handleStorageChange);
//       clearInterval(interval);
//     };
//   }, []);

//   // Filtrar opciones basado en el término de búsqueda
//   const filteredOptions = options.filter((option) =>
//     option.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   // Sincronizar selecciones SOLO cuando el valor cambia externamente (carga inicial, edición, etc.)
//   // NO sincronizar durante la interacción del usuario
//   useEffect(() => {
//     if (IsMultiple && selectRef.current && !skipSyncRef.current) {
//       const select = selectRef.current;
//       const options = Array.from(select.options);
//       const currentSelected = options
//         .filter(opt => opt.selected && opt.value !== "" && opt.value !== "null")
//         .map(opt => opt.value)
//         .sort();
//       const formikValue = Array.isArray(value) ? [...value].sort() : [];
      
//       // Solo sincronizar si el valor de formik es diferente al estado actual del DOM
//       // Esto significa que el cambio vino de fuera (no del usuario)
//       const currentSelectedStr = JSON.stringify(currentSelected);
//       const formikValueStr = JSON.stringify(formikValue);
      
//       if (currentSelectedStr !== formikValueStr) {
//         // El valor cambió desde fuera, sincronizar el DOM
//         options.forEach(option => {
//           if (option.value !== "" && option.value !== "null") {
//             option.selected = Array.isArray(value) && value.includes(option.value);
//           }
//         });
//       }
//     }
//   }, [value, IsMultiple]);

//   const selectStyle: CSSProperties = {
//     width: "100%",
//     border: "none",
//     outline: "none",
//     backgroundColor: "transparent",
//     padding: "0.5rem 0",
//     color: "var(--text-color)",
//     ...sizeStyles[size],
//   };

//   const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     if (IsMultiple) {
//       // Marcar que estamos en medio de una interacción del usuario
//       skipSyncRef.current = true;
      
//       // Para select multiple, obtener TODAS las opciones seleccionadas del DOM
//       // El navegador ya maneja el toggle automáticamente (click = seleccionar, click de nuevo = deseleccionar)
//       const selectedOptions = Array.from(e.target.selectedOptions);
//       const selectedValues = selectedOptions
//         .map(option => option.value)
//         .filter(val => val !== "" && val !== "null" && val !== null);
      
//       // Actualizar formik con todas las opciones seleccionadas
//       formik.setFieldValue(name, selectedValues);
      
//       // Resetear el flag después de que React procese el cambio
//       // Usar un microtask para asegurar que se ejecute después del render
//       Promise.resolve().then(() => {
//         setTimeout(() => {
//           skipSyncRef.current = false;
//         }, 0);
//       });
//     } else {
//       const selectedValue = e.target.value;
//       // Ignorar valores vacíos o null para select simple
//       if (!selectedValue || selectedValue === "" || selectedValue === "null") {
//         return;
//       }
//       formik.setFieldValue(name, selectedValue);
//     }
//   };

//   const handleRemoveSelected = (valueToRemove: string) => {
//     const updatedValues = (value as string[]).filter(
//       (val) => val !== valueToRemove && val !== "" && val !== null
//     );
//     formik.setFieldValue(name, updatedValues.length > 0 ? updatedValues : []);
//   };

//   // Para mostrar los nombres correctos en las "etiquetas" seleccionadas
//   const getOptionName = (val: string) =>
//     options.find((opt) => opt.value == val)?.name ;

//   return (
//     <div className={`${className} bg-gray-100 p-2` } style={{ marginBottom: "1rem" }}>
//       {label && <label htmlFor={name} className="text-muted fw-bold fs-6">{label}</label>}

//       {/* Campo de búsqueda */}
//       <div style={{ marginBottom: "0.5rem" }}>
//         <input
//           type="text"
//           placeholder="Buscar opciones..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           style={{
//             width: "100%",
//             padding: "0.5rem",
//             border: "1px solid var(--border-color-bottom)",
//             borderRadius: "4px",
//             backgroundColor: isModeDark ? "#1f1f1f" : "#fff",
//             color: isModeDark ? "#fff" : "var(--text-color)",
//             fontSize: "0.9rem",
//           }}
//           className="form-control form-control-solid form-control-lg fw-bold text-muted cursor-pointer mt-4"
//         />
//       </div>

//       <select
//         ref={selectRef}
//         id={name}
//         name={name}
//         style={selectStyle}
//         className="custom-select"
//         {...(IsMultiple ? {} : { value: value || "" })}
//         onChange={handleSelectChange}
//         multiple={IsMultiple}
//         size={IsMultiple ? Math.min(filteredOptions.length + 1, 10) : undefined}
//       >
//         {!IsMultiple && (
//           <option value="" disabled>
//             Seleccionar...
//           </option>
//         )}
//         {filteredOptions.length > 0 ? (
//           filteredOptions.map((opt, idx) => (
//             <option 
//               key={`${opt.value}-${idx}`} 
//               value={opt.value}
//               className="text-muted p-3"
//             >
//               {opt.name}
//             </option>
//           ))
//         ) : (
//           <option value="" disabled>
//             No se encontraron opciones
//           </option>
//         )}
//       </select>

//       {IsMultiple && Array.isArray(value) && value.length > 0 && (
//         <div style={{ marginTop: "1rem" }}>
//           <h4>Opciones seleccionadas:</h4>
//           <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
//             {value.map((selected, index) => (
//               <div
//                 key={index}
//                 style={{
//                   padding: "5px 10px",
//                   backgroundColor: "#007bff",
//                   color: "white",
//                   borderRadius: "20px",
//                   display: "flex",
//                   alignItems: "center",
//                 }}
//               >
//                 {getOptionName(selected)}
//                 <button
//                   type="button"
//                   onClick={() => handleRemoveSelected(selected)}
//                   style={{
//                     marginLeft: "10px",
//                     background: "none",
//                     border: "none",
//                     color: "white",
//                     cursor: "pointer",
//                   }}
//                 >
//                   ✖
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {formik.touched[name] && formik.errors[name] && (
//         <div style={{ color: "red", marginTop: "5px" }}>
//           {formik.errors[name] as string}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SelectMultiple;
import { FormikProps } from "formik";
import React, { CSSProperties, FC, useState, useEffect } from "react";

type SelectSize = "sm" | "md" | "lg";

interface Option {
  name: string;
  value: string;
}

interface SelectMultipleProps {
  name: string;
  label?: string;
  size?: SelectSize;
  options: Option[];
  IsMultiple?: boolean;
  formik: FormikProps<any>;
  className?: string;
  required?: boolean;
}

const sizeStyles: Record<SelectSize, React.CSSProperties> = {
  sm: {
    fontSize: "1rem",
    borderBottom: "1px solid var(--border-color-bottom)",
    padding: "0.375rem 0",
    color: "var(--text-color)",
  },
  md: {
    fontSize: "1.20rem",
    borderBottom: "2.5px solid var(--border-color-bottom)",
    padding: "0.5rem 0",
    color: "var(--text-color)",
    fontWeight: "semibold",
  },
  lg: {
    fontSize: "1.5rem",
    borderBottom: "2.5px solid var(--border-color-bottom)",
    padding: "0.75rem 0",
    fontWeight: "semibold",
    color: "var(--text-color)",
  },
};

const SelectMultiple: FC<SelectMultipleProps> = ({
  name,
  label,
  size = "md",
  options,
  IsMultiple = false,
  formik,
  className,
  required = false,
}) => {
  // Obtener valor actual del formik
  const rawValue = formik.values[name];
  const value = IsMultiple
    ? (Array.isArray(rawValue) ? rawValue.filter(v => v !== "" && v !== null) : [])
    : (rawValue || "");

  const [searchTerm, setSearchTerm] = useState("");
  const [isModeDark, setIsModeDark] = useState(false);

  // Detectar modo oscuro
  useEffect(() => {
    const themeMode = localStorage.getItem("kt_theme_mode_value");
    setIsModeDark(themeMode === "dark");

    const handleStorageChange = () => {
      const currentTheme = localStorage.getItem("kt_theme_mode_value");
      setIsModeDark(currentTheme === "dark");
    };

    window.addEventListener("storage", handleStorageChange);
    const interval = setInterval(() => {
      const currentTheme = localStorage.getItem("kt_theme_mode_value");
      setIsModeDark(currentTheme === "dark");
    }, 500);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  // Filtrar opciones según búsqueda
  const filteredOptions = options.filter((option) =>
    option.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectStyle: CSSProperties = {
    width: "100%",
    border: "none",
    outline: "none",
    backgroundColor: "transparent",
    padding: "0.5rem 0",
    color: "var(--text-color)",
    ...sizeStyles[size],
  };

  // Manejar clic en una opción específica
  const handleOptionClick = (selectedValue: string) => {
    if (!IsMultiple) {
      formik.setFieldValue(name, selectedValue);
      return;
    }

    // Normalizar valores: convertir a string y eliminar duplicados
    let updatedValues = Array.isArray(value) 
      ? [...new Set(value.filter(v => v !== "" && v !== null && v !== undefined).map(v => String(v)))]
      : [];
    
    const normalizedSelectedValue = String(selectedValue);

    // Verificar si ya está seleccionado (comparación normalizada)
    const isSelected = updatedValues.some(v => String(v) === normalizedSelectedValue);

    if (isSelected) {
      // quitar si ya estaba seleccionada
      updatedValues = updatedValues.filter(v => String(v) !== normalizedSelectedValue);
    } else {
      // agregar si no estaba
      updatedValues.push(normalizedSelectedValue);
    }

    // Eliminar duplicados finales por si acaso
    updatedValues = [...new Set(updatedValues)];

    formik.setFieldValue(name, updatedValues);
  };

  // Quitar una etiqueta manualmente
  const handleRemoveSelected = (valueToRemove: string) => {
    const updatedValues = (value as string[]).filter(
      (val) => val !== valueToRemove && val !== "" && val !== null
    );
    formik.setFieldValue(name, updatedValues.length > 0 ? updatedValues : []);
  };

  const getOptionName = (val: string) =>
    options.find((opt) => opt.value == val)?.name || val;

  return (
    <div className={`${className} bg-gray-100 p-2`} style={{ marginBottom: "1rem" }}>
      {label && (
        <label htmlFor={name} className="text-muted fw-bold fs-6">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}

      {/* Campo de búsqueda */}
      <div style={{ marginBottom: "0.5rem" }}>
        <input
          type="text"
          placeholder="Buscar opciones..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "0.5rem",
            border: "1px solid var(--border-color-bottom)",
            borderRadius: "4px",
            backgroundColor: isModeDark ? "#1f1f1f" : "#fff",
            color: isModeDark ? "#fff" : "var(--text-color)",
            fontSize: "0.9rem",
          }}
          className="form-control form-control-solid form-control-lg fw-bold text-muted cursor-pointer mt-4"
        />
      </div>

      {/* Selector */}
      <select
        id={name}
        name={name}
        style={selectStyle}
        className="custom-select"
        multiple={IsMultiple}
        value={IsMultiple ? value : value || ""}
        size={IsMultiple ? Math.min(filteredOptions.length + 1, 10) : undefined}
        onClick={(e) => e.stopPropagation()} // evita que el select entero reaccione
      >
        {!IsMultiple && (
          <option value="" disabled>
            Seleccionar...
          </option>
        )}
        {filteredOptions.length > 0 ? (
          filteredOptions.map((opt, idx) => (
            <option
              key={`${opt.value}-${idx}`}
              value={opt.value}
              className="text-muted p-3"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleOptionClick(opt.value);
              }}
            >
              {opt.name}
            </option>
          ))
        ) : (
          <option value="" disabled>
            No se encontraron opciones
          </option>
        )}
      </select>

      {/* Etiquetas seleccionadas */}
      {IsMultiple && Array.isArray(value) && value.length > 0 && (
        <div style={{ marginTop: "1rem" }}>
          <h4>Opciones seleccionadas:</h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {value.map((selected, index) => (
              <div
                key={index}
                style={{
                  padding: "5px 10px",
                  backgroundColor: "#007bff",
                  color: "white",
                  borderRadius: "20px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {getOptionName(selected)}
                <button
                  type="button"
                  onClick={() => handleRemoveSelected(selected)}
                  style={{
                    marginLeft: "10px",
                    background: "none",
                    border: "none",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  ✖
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error Formik */}
      {formik.touched[name] && formik.errors[name] && (
        <div style={{ color: "red", marginTop: "5px" }}>
          {formik.errors[name] as string}
        </div>
      )}
    </div>
  );
};

export default SelectMultiple;
