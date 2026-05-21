import { FormikProps } from "formik";
import React, { CSSProperties, FC, useState, useEffect, useRef, useMemo, useCallback } from "react";
import { validateNumberKey } from "../../../../../utils/inputValidators";

type SelectSize = "sm" | "md" | "lg";

interface Option {
  name: string;
  value: string;
  badge?: string;
  price?: string;
}

interface ItemWithQuantity {
  id: number;
  amount: number;
}

interface SelectMultipleWithQuantityProps {
  name: string;
  label?: string;
  size?: SelectSize;
  options: Option[];
  formik: FormikProps<any>;
  className?: string;
  required?: boolean;
  // Callback para notificar cambios en el estado local (fuente de verdad)
  onItemsChange?: (items: ItemWithQuantity[]) => void;
  // Estado inicial desde formik (solo para inicialización)
  initialItems?: ItemWithQuantity[];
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

const SelectMultipleWithQuantity: FC<SelectMultipleWithQuantityProps> = ({
  name,
  label,
  size = "md",
  options,
  formik,
  className,
  required = false,
  onItemsChange,
  initialItems,
}) => {
  // ESTADO LOCAL COMO FUENTE DE VERDAD: Trabajar con estado en lugar de refs
  // Esto garantiza que los cálculos siempre usen los valores más recientes
  const [items, setItems] = useState<ItemWithQuantity[]>(initialItems || []);
  
  // Ref para rastrear si ya se inicializó el componente
  const isInitializedRef = useRef<boolean>(false);
  
  // Ref para rastrear si el cambio viene del mismo componente (para ignorarlo en el useEffect)
  const isInternalUpdateRef = useRef<boolean>(false);
  
  // Ref para almacenar el último valor de initialItems que se aplicó
  const lastAppliedInitialItemsRef = useRef<string>("");
  
  // Ref para almacenar las cantidades pendientes de los inputs (antes del debounce)
  const pendingQuantitiesRef = useRef<Map<number, number>>(new Map());
  
  // Ref para almacenar referencias a los timeouts activos de cada input
  const activeDebouncesRef = useRef<Map<number, { timeout: NodeJS.Timeout; value: number }>>(new Map());
  
  const [searchTerm, setSearchTerm] = useState("");
  const [isModeDark, setIsModeDark] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Función helper para normalizar items y preservar cantidades
  const normalizeItems = useCallback((items: any[]): ItemWithQuantity[] => {
    if (!Array.isArray(items)) return [];
    
    const normalized = items
      .filter((item: any) => {
        if (!item || typeof item === 'function') return false;
        const itemId = typeof item === 'object' && item !== null && 'id' in item
          ? Number(item.id)
          : Number(item);
        return !isNaN(itemId) && itemId > 0;
      })
      .map((item: any) => {
        const id = typeof item === 'object' && item !== null && 'id' in item
          ? Number(item.id)
          : Number(item);
        
        let rawAmount: any = undefined;
        if (typeof item === 'object' && item !== null && 'amount' in item) {
          rawAmount = item.amount;
        }
        
        if (rawAmount !== undefined && rawAmount !== null && rawAmount !== '' && !isNaN(Number(rawAmount))) {
          const numAmount = Number(rawAmount);
          return { id, amount: numAmount > 0 ? numAmount : 1 };
        }
        
        return { id, amount: 1 };
      });
    
    // Eliminar duplicados
    const uniqueItemsMap = new Map<number, ItemWithQuantity>();
    normalized.forEach((item) => {
      const existing = uniqueItemsMap.get(item.id);
      if (!existing || item.amount > existing.amount) {
        uniqueItemsMap.set(item.id, item);
      }
    });
    
    return Array.from(uniqueItemsMap.values());
  }, []);
  
  // Inicializar desde formik solo una vez al montar (si no hay initialItems)
  useEffect(() => {
    if (!isInitializedRef.current) {
      if (initialItems && initialItems.length > 0) {
        const normalized = normalizeItems(initialItems);
        setItems(normalized);
        if (onItemsChange) {
          onItemsChange(normalized);
        }
        // Guardar el valor inicial aplicado
        lastAppliedInitialItemsRef.current = JSON.stringify(
          normalized.map(i => ({ id: i.id, amount: i.amount })).sort((a, b) => a.id - b.id)
        );
      } else {
        const formikValue = formik.getFieldMeta(name)?.value ?? formik.values[name] ?? [];
        if (Array.isArray(formikValue) && formikValue.length > 0) {
          const normalized = normalizeItems(formikValue);
          setItems(normalized);
          if (onItemsChange) {
            onItemsChange(normalized);
          }
          // Guardar el valor inicial aplicado
          lastAppliedInitialItemsRef.current = JSON.stringify(
            normalized.map(i => ({ id: i.id, amount: i.amount })).sort((a, b) => a.id - b.id)
          );
        }
      }
      isInitializedRef.current = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // CRÍTICO: Actualizar items cuando initialItems cambia (especialmente en modo edición)
  // Esto permite que el componente se actualice cuando los datos del backend llegan después
  useEffect(() => {
    // Solo actualizar si ya se inicializó Y el cambio NO viene del componente interno
    if (isInitializedRef.current && !isInternalUpdateRef.current) {
      // Crear una representación string de initialItems para comparar
      const initialItemsStr = JSON.stringify(
        (initialItems || []).map(i => ({ id: i.id, amount: i.amount })).sort((a, b) => a.id - b.id)
      );
      
      // Si initialItems no cambió desde la última vez que se aplicó, no hacer nada
      if (initialItemsStr === lastAppliedInitialItemsRef.current) {
        return;
      }
      
      // Si hay initialItems válidos, normalizarlos y comparar
      if (initialItems && initialItems.length > 0) {
        const normalized = normalizeItems(initialItems);
        
        // Comparar solo IDs para detectar cuando se agregan/eliminan items
        const currentIds = items.map(i => i.id).sort((a, b) => a - b);
        const newIds = normalized.map(i => i.id).sort((a, b) => a - b);
        const idsChanged = JSON.stringify(currentIds) !== JSON.stringify(newIds);
        
        // Si los IDs cambiaron (se agregaron o eliminaron items), actualizar todo
        if (idsChanged) {
          setItems(normalized);
          if (onItemsChange) {
            onItemsChange(normalized);
          }
          lastAppliedInitialItemsRef.current = initialItemsStr;
        } else {
          // Si los IDs son iguales, solo actualizar si:
          // 1. El estado local está vacío (inicialización)
          // 2. O todos los amounts en el estado local son 1 (aún no se han editado)
          const allAmountsAreOne = items.length > 0 && items.every(item => item.amount === 1);
          
          if (items.length === 0 || allAmountsAreOne) {
            setItems(normalized);
            if (onItemsChange) {
              onItemsChange(normalized);
            }
            lastAppliedInitialItemsRef.current = initialItemsStr;
          }
          // Si el usuario ya editó las cantidades (no todos son 1), NO sobrescribir
        }
      } else if (items.length > 0) {
        // Si initialItems está vacío pero items tiene valores, resetear
        // (esto puede pasar cuando se resetea el formulario)
        setItems([]);
        if (onItemsChange) {
          onItemsChange([]);
        }
        lastAppliedInitialItemsRef.current = "";
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialItems]);
  
  // Función para actualizar items y notificar cambios
  const updateItems = useCallback((newItems: ItemWithQuantity[]) => {
    // Marcar que este cambio viene del componente interno
    isInternalUpdateRef.current = true;
    setItems(newItems);
    if (onItemsChange) {
      onItemsChange(newItems);
    }
    // Sincronizar con formik (pero no como fuente de verdad, solo para validación)
    formik.setFieldValue(name, newItems, false);
    
    // Actualizar el último valor aplicado para evitar que se sobrescriba
    const newItemsStr = JSON.stringify(
      newItems.map(i => ({ id: i.id, amount: i.amount })).sort((a, b) => a.id - b.id)
    );
    lastAppliedInitialItemsRef.current = newItemsStr;
    
    // Resetear el flag después de un breve delay para permitir que el useEffect procese
    setTimeout(() => {
      isInternalUpdateRef.current = false;
    }, 100);
  }, [name, formik, onItemsChange]);
  
  // Función para aplicar todas las cantidades pendientes al estado
  const applyPendingQuantities = useCallback((): ItemWithQuantity[] => {
    // Cancelar todos los debounces activos y aplicar sus valores inmediatamente
    activeDebouncesRef.current.forEach((debounceInfo, itemId) => {
      clearTimeout(debounceInfo.timeout);
      pendingQuantitiesRef.current.set(itemId, debounceInfo.value);
    });
    activeDebouncesRef.current.clear();
    
    // Aplicar todas las cantidades pendientes al estado actual
    const updatedItems = items.map(item => {
      const pendingAmount = pendingQuantitiesRef.current.get(item.id);
      if (pendingAmount !== undefined && pendingAmount > 0) {
        return { ...item, amount: pendingAmount };
      }
      return item;
    });
    
    // Limpiar cantidades pendientes después de aplicarlas
    pendingQuantitiesRef.current.clear();
    
    // Actualizar el estado si hay cambios
    if (JSON.stringify(updatedItems) !== JSON.stringify(items)) {
      updateItems(updatedItems);
    }
    
    return updatedItems;
  }, [items, updateItems]);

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

  // Filtrar opciones basado en el término de búsqueda
  const filteredOptions = options.filter((option) =>
    option.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Items con cantidades pendientes aplicadas para mostrar en la UI
  const displayItems = useMemo(() => {
    return items.map(item => {
      const pendingAmount = pendingQuantitiesRef.current.get(item.id);
      if (pendingAmount !== undefined && pendingAmount > 0) {
        return { ...item, amount: pendingAmount };
      }
      return item;
    });
  }, [items]);
  
  // Obtener IDs de items ya seleccionados
  const selectedIds = displayItems.map((item) => String(item.id));
  
  // Obtener opciones disponibles (no seleccionadas)
  const availableOptions = filteredOptions.filter(
    (opt) => !selectedIds.includes(String(opt.value))
  );



  // Manejar selección de una opción
  const handleOptionClick = useCallback((selectedValue: string) => {
    const selectedId = Number(selectedValue);
    
    // CRÍTICO: Aplicar todas las cantidades pendientes antes de agregar el nuevo item
    const currentItems = applyPendingQuantities();
    
    // Verificar si ya existe para evitar duplicados
    const alreadyExists = currentItems.some((item:any) => item.id === selectedId);
    if (alreadyExists) {
      return; // No agregar si ya existe
    }
    
    const newItem: ItemWithQuantity = {
      id: selectedId,
      amount: 1, // Cantidad por defecto: 1
    };
    
    // Crear un nuevo array preservando TODOS los items existentes con sus cantidades EXACTAS
    const updatedItems = [...currentItems, newItem];
    
    // Actualizar el estado (fuente de verdad)
    // Esto automáticamente notifica a onItemsChange que actualizará el estado en Body.tsx
    // y el hook de cálculo se actualizará automáticamente cuando cambie el estado
    updateItems(updatedItems);
    
    formik.setFieldTouched(name, true);
    formik.validateField(name);
  }, [applyPendingQuantities, updateItems, name, formik]);

  // Manejar cambio de cantidad
  const handleQuantityChange = useCallback((itemId: number, newAmount: number) => {
    // Validar y normalizar el valor
    const amount = Math.max(1, Math.floor(newAmount) || 1); // Mínimo 1, solo enteros
    
    // Actualizar solo el item específico, preservando todos los demás
    const updatedItems = items.map(item => {
      if (item.id === itemId) {
        return { ...item, amount: amount };
      }
      // Preservar el amount EXACTO de los otros items
      return item;
    });
    
    // Actualizar el estado (fuente de verdad)
    // Esto automáticamente notifica a onItemsChange que actualizará el estado en Body.tsx
    // y el hook de cálculo se actualizará automáticamente cuando cambie el estado
    updateItems(updatedItems);
    
    // Guardar también en el ref de cantidades pendientes para la UI
    pendingQuantitiesRef.current.set(itemId, amount);
    
    formik.setFieldTouched(name, true);
    formik.validateField(name);
  }, [items, updateItems, name, formik]);

  // Eliminar un item
  const handleRemoveItem = useCallback((itemId: number) => {
    // Filtrar el item eliminado
    const currentItems = items.filter(item => item.id !== itemId);
    
    // Actualizar el estado (fuente de verdad)
    updateItems(currentItems);
    
    // Limpiar cantidades pendientes y debounces del item eliminado
    pendingQuantitiesRef.current.delete(itemId);
    const debounceInfo = activeDebouncesRef.current.get(itemId);
    if (debounceInfo) {
      clearTimeout(debounceInfo.timeout);
      activeDebouncesRef.current.delete(itemId);
    }
    
    formik.setFieldTouched(name, true);
    formik.validateField(name);
  }, [items, updateItems, name, formik]);

  // Obtener nombre de la opción
  const getOptionName = (itemId: number) => {
    const option = options.find((opt) => opt.value == String(itemId));
    if (!option) return `ID: ${itemId}`;
    return option.name;
  };

  // Obtener precio de la opción
  const getOptionPrice = (itemId: number) => {
    const option = options.find((opt) => opt.value == String(itemId));
    return option?.price || "";
  };

  // Obtener badge de la opción
  const getOptionBadge = (itemId: number) => {
    const option = options.find((opt) => opt.value == String(itemId));
    return option?.badge || "";
  };

  // Componente interno para manejar el estado local del input de cantidad
  // Esto evita que el valor se revierta mientras el usuario está escribiendo
  const QuantityInputComponent: FC<{
    itemId: number;
    initialAmount: number;
    onQuantityChange: (itemId: number, amount: number) => void;
    isModeDark: boolean;
  }> = ({ itemId, initialAmount, onQuantityChange, isModeDark }) => {
    const [localAmount, setLocalAmount] = useState<string>(initialAmount.toString());
    const inputRef = useRef<HTMLInputElement>(null);
    
    // Sincronizar con el valor de formik cuando cambia externamente
    useEffect(() => {
      setLocalAmount(initialAmount.toString());
    }, [initialAmount]);
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setLocalAmount(value);
      
      // Actualizar formik solo si el valor es válido
      if (value !== "" && !isNaN(Number(value)) && Number(value) >= 1) {
        onQuantityChange(itemId, Number(value));
      }
    };
    
    const handleBlur = () => {
      const numValue = Number(localAmount) || 1;
      const finalValue = Math.max(1, Math.floor(numValue));
      setLocalAmount(finalValue.toString());
      onQuantityChange(itemId, finalValue);
    };
    
    return (
      <input
        ref={inputRef}
        type="text"
        value={localAmount}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyPress={validateNumberKey}
        style={{
          width: "80px",
          padding: "0.5rem",
          border: "1px solid var(--border-color-bottom)",
          borderRadius: "4px",
          textAlign: "center",
          backgroundColor: isModeDark ? "#1f1f1f" : "#fff",
          color: "var(--text-color)",
        }}
        className="form-control form-control-solid"
      />
    );
  };

  const selectStyle: CSSProperties = {
    width: "100%",
    border: "none",
    outline: "none",
    backgroundColor: "transparent",
    padding: "0.5rem 0",
    color: "var(--text-color)",
    ...sizeStyles[size],
  };

  return (
    <div
      className={`${className} bg-gray-100 p-2`}
      style={{ marginBottom: "1rem" }}
      ref={containerRef}
    >
      {label && (
        <label htmlFor={name} className="text-muted fw-bold fs-6">
          {label}
          {required && <span className="text-danger ms-1">*</span>}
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

      {/* Lista de opciones disponibles */}
      {availableOptions.length > 0 && (
        <div
          style={{
            maxHeight: "200px",
            overflowY: "auto",
            border: "1px solid var(--border-color-bottom)",
            borderRadius: "4px",
            padding: "0.5rem",
            backgroundColor: isModeDark ? "#1f1f1f" : "#fff",
            marginBottom: "1rem",
          }}
        >
          {availableOptions.map((opt, idx) => (
            <div
              key={`${opt.value}-${idx}`}
              onClick={() => handleOptionClick(opt.value)}
              style={{
                padding: "0.75rem",
                cursor: "pointer",
                borderBottom:
                  idx < availableOptions.length - 1
                    ? "1px solid var(--border-color-bottom)"
                    : "none",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor:
                  isModeDark
                    ? "transparent"
                    : "transparent",
                transition: "background-color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isModeDark
                  ? "#2d2d2d"
                  : "#f0f0f0";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: "bold",
                    color: "var(--text-color)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {opt.name}
                </div>
                {opt.price && (
                  <div
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    {opt.price}
                  </div>
                )}
                {opt.badge && (
                  <div
                    style={{ marginTop: "0.25rem" }}
                    dangerouslySetInnerHTML={{ __html: opt.badge }}
                  />
                )}
              </div>
              <div
                style={{
                  marginLeft: "1rem",
                  color: "#007bff",
                  fontSize: "1.2rem",
                }}
              >
                +
              </div>
            </div>
          ))}
        </div>
      )}

      {availableOptions.length === 0 && filteredOptions.length > 0 && (
        <div
          style={{
            padding: "1rem",
            textAlign: "center",
            color: "var(--text-muted)",
            fontStyle: "italic",
          }}
        >
          Todas las opciones disponibles están seleccionadas
        </div>
      )}

      {filteredOptions.length === 0 && (
        <div
          style={{
            padding: "1rem",
            textAlign: "center",
            color: "var(--text-muted)",
            fontStyle: "italic",
          }}
        >
          No se encontraron opciones
        </div>
      )}

      {/* Items seleccionados con cantidad */}
      {displayItems.length > 0 && (
        <div style={{ marginTop: "1rem" }}>
          <h5 style={{ marginBottom: "0.75rem", color: "var(--text-color)" }}>
            Items seleccionados:
          </h5>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {displayItems.map((item) => {
              // Componente interno para manejar el estado local del input
              const QuantityInput = () => {
                // Obtener el valor actual del item desde el estado (fuente de verdad)
                const getCurrentAmount = () => {
                  // Leer del estado local
                  const stateItem = items.find(r => r.id === item.id);
                  if (stateItem) {
                    return stateItem.amount;
                  }
                  // Fallback al item del displayItems
                  return item.amount;
                };
                
                const currentAmount = getCurrentAmount();
                const [localAmount, setLocalAmount] = useState<string>(currentAmount.toString());
                const inputRef = useRef<HTMLInputElement>(null);
                const isFocusedRef = useRef<boolean>(false);
                const itemIdRef = useRef<number>(item.id);
                const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
                const lastUpdatedValueRef = useRef<number>(currentAmount);
                
                // Actualizar itemIdRef si cambia
                useEffect(() => {
                  itemIdRef.current = item.id;
                  // Solo actualizar si NO estamos enfocados (para no interrumpir la escritura)
                  if (!isFocusedRef.current) {
                    const newAmount = getCurrentAmount();
                    setLocalAmount(newAmount.toString());
                    lastUpdatedValueRef.current = newAmount;
                  }
                }, [item.id]);
                
                // Sincronizar con el estado solo cuando cambia externamente y no estamos enfocados
                useEffect(() => {
                  // CRÍTICO: No actualizar mientras el usuario está escribiendo
                  if (!isFocusedRef.current) {
                    // Obtener el valor más reciente del estado
                    let latestAmount = getCurrentAmount();
                    
                    // Si hay una cantidad pendiente para este item, usarla (es más reciente)
                    const pendingAmount = pendingQuantitiesRef.current.get(item.id);
                    if (pendingAmount !== undefined && pendingAmount > 0) {
                      latestAmount = pendingAmount;
                    }
                    
                    // Solo actualizar si el valor cambió externamente (no por nuestro input)
                    if (latestAmount !== lastUpdatedValueRef.current) {
                      setLocalAmount(latestAmount.toString());
                      lastUpdatedValueRef.current = latestAmount;
                    }
                  }
                  // Depender del estado items para detectar cambios
                  // eslint-disable-next-line react-hooks/exhaustive-deps
                }, [items, item.id]);
                
                const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                  const value = e.target.value;
                  
                  // CRÍTICO: Actualizar el estado local inmediatamente para que el input responda
                  setLocalAmount(value);
                  
                  // Limpiar timeout anterior y remover del mapa de debounces activos
                  if (debounceTimeoutRef.current) {
                    clearTimeout(debounceTimeoutRef.current);
                    debounceTimeoutRef.current = null;
                    activeDebouncesRef.current.delete(itemIdRef.current);
                  }
                  
                  // Actualizar formik con debounce para evitar conflictos durante incrementos progresivos
                  if (value !== "" && !isNaN(Number(value))) {
                    const numValue = Number(value);
                    if (numValue >= 1) {
                      // Guardar la cantidad pendiente inmediatamente en el ref
                      // Esto permite que se preserve incluso si se agrega un nuevo item antes del debounce
                      pendingQuantitiesRef.current.set(itemIdRef.current, numValue);
                      
                      // Usar debounce de 300ms para dar tiempo al usuario de seguir escribiendo
                      const timeout = setTimeout(() => {
                        // Verificar que el valor no haya cambiado mientras esperábamos
                        const currentInputValue = Number(inputRef.current?.value || value);
                        if (currentInputValue >= 1) {
                          // CRÍTICO: Actualizar lastUpdatedValueRef ANTES de llamar handleQuantityChange
                          // para evitar que el useEffect interfiera
                          lastUpdatedValueRef.current = currentInputValue;
                          // CRÍTICO: Siempre guardar el valor, sin verificar si cambió
                          handleQuantityChange(itemIdRef.current, currentInputValue);
                          // Limpiar la cantidad pendiente y el debounce activo después de aplicarla
                          pendingQuantitiesRef.current.delete(itemIdRef.current);
                          activeDebouncesRef.current.delete(itemIdRef.current);
                        }
                      }, 300);
                      
                      // Guardar el timeout en el mapa de debounces activos
                      debounceTimeoutRef.current = timeout;
                      activeDebouncesRef.current.set(itemIdRef.current, { timeout, value: numValue });
                    } else if (value === "" || value === "0") {
                      // Permitir valores vacíos o "0" mientras el usuario está escribiendo
                      // No actualizar el estado hasta que termine (onBlur)
                    }
                  }
                };
                
                const handleFocus = () => {
                  isFocusedRef.current = true;
                };
                
                const handleBlur = () => {
                  isFocusedRef.current = false;
                  
                  // Limpiar timeout si existe y remover del mapa de debounces activos
                  if (debounceTimeoutRef.current) {
                    clearTimeout(debounceTimeoutRef.current);
                    debounceTimeoutRef.current = null;
                    activeDebouncesRef.current.delete(itemIdRef.current);
                  }
                  
                  // Obtener el valor actual del input (puede haber cambiado desde localAmount)
                  const currentInputValue = inputRef.current?.value || localAmount;
                  const numValue = Number(currentInputValue);
                  let finalValue: number;
                  
                  if (isNaN(numValue) || numValue < 1) {
                    finalValue = 1;
                  } else {
                    finalValue = Math.max(1, Math.floor(numValue));
                  }
                  
                  // Actualizar el estado local con el valor final
                  setLocalAmount(finalValue.toString());
                  
                  // CRÍTICO: Actualizar formik inmediatamente cuando pierde el foco
                  // Actualizar lastUpdatedValueRef ANTES para evitar que el useEffect interfiera
                  lastUpdatedValueRef.current = finalValue;
                  // CRÍTICO: Siempre guardar el valor en onBlur, sin verificar si cambió
                  handleQuantityChange(itemIdRef.current, finalValue);
                  
                  // Limpiar la cantidad pendiente después de aplicarla
                  pendingQuantitiesRef.current.delete(itemIdRef.current);
                };
                
                // Cleanup al desmontar
                useEffect(() => {
                  return () => {
                    if (debounceTimeoutRef.current) {
                      clearTimeout(debounceTimeoutRef.current);
                      activeDebouncesRef.current.delete(itemIdRef.current);
                    }
                  };
                }, []);
                
                return (
                  <input
                    ref={inputRef}
                    type="text"
                    value={localAmount}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onKeyPress={validateNumberKey}
                    style={{
                      width: "80px",
                      padding: "0.5rem",
                      border: "1px solid var(--border-color-bottom)",
                      borderRadius: "4px",
                      textAlign: "center",
                      backgroundColor: isModeDark ? "#1f1f1f" : "#fff",
                      color: "var(--text-color)",
                    }}
                    className="form-control form-control-solid"
                  />
                );
              };
              
              return (
                <div
                  key={item.id}
                  style={{
                    padding: "0.75rem",
                    backgroundColor: isModeDark ? "#2d2d2d" : "#fff",
                    border: "1px solid var(--border-color-bottom)",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontWeight: "bold",
                        color: "var(--text-color)",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {getOptionName(item.id)}
                    </div>
                    {getOptionPrice(item.id) && (
                      <div
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--text-muted)",
                          marginBottom: "0.25rem",
                        }}
                      >
                        {getOptionPrice(item.id)}
                      </div>
                    )}
                    {getOptionBadge(item.id) && (
                      <div
                        style={{ marginTop: "0.25rem" }}
                        dangerouslySetInnerHTML={{ __html: getOptionBadge(item.id) }}
                      />
                    )}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--text-color)",
                        marginRight: "0.5rem",
                      }}
                    >
                      Cantidad:
                    </label>
                    <QuantityInput />
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.id)}
                      style={{
                        marginLeft: "0.5rem",
                        padding: "0.5rem 0.75rem",
                        background: "#dc3545",
                        border: "none",
                        color: "white",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "0.9rem",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#c82333";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "#dc3545";
                      }}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              );
            })}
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

export default SelectMultipleWithQuantity;
