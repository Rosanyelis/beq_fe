import { useSearchParams } from "react-router-dom";
import { useEffect, useRef } from "react";
import { useQueryRequest } from "../../../../../../context/admin/variableUnifere/QueryRequestProvider.tsx";
import { TABLE_OPTIONS } from "../../../../../../../domain/models/admin/variableUnifere/ModuleModel.ts";


export const TableToggle = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { updateState, state } = useQueryRequest();
  const previousTableNameRef = useRef<string | null>(null);
  // Usar el último elemento que es "admin_type_model" como valor por defecto
  const DEFAULT_TABLE = TABLE_OPTIONS.find((opt) => opt.value === "admin_type_model")?.value || TABLE_OPTIONS[TABLE_OPTIONS.length - 1].value;
  
  const currentTable = searchParams.get("table_name") || DEFAULT_TABLE;

  // Función para cambiar de tabla
  const handleTableChange = (tableValue: string) => {
    const newSearchParams = new URLSearchParams(searchParams);
    
    // Siempre establecer table_name en la URL, incluso si es la tabla por defecto
    newSearchParams.set("table_name", tableValue);
    
    // Actualizar la URL sin recargar la página
    setSearchParams(newSearchParams, { replace: true });
  };

  // Sincronizar con el filtro cuando cambie la URL o al montarse
  useEffect(() => {
    let tableName = searchParams.get("table_name");
    
    // Si no hay table_name en la URL, establecer el valor por defecto en la URL
    if (!tableName) {
      tableName = DEFAULT_TABLE;
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.set("table_name", tableName);
      setSearchParams(newSearchParams, { replace: true });
      return; // El useEffect se ejecutará de nuevo con el nuevo parámetro
    }
    
    // Evitar actualizaciones innecesarias si el valor no cambió
    if (previousTableNameRef.current === tableName) {
      return;
    }
    
    previousTableNameRef.current = tableName;
    const currentTableInState = state.filter?.table_name;
    console.log("currentTableInState", currentTableInState);
    console.log("tableName", tableName);
    // Solo actualizar si el table_name cambió o no está en el estado
    if (currentTableInState !== tableName) {
      // Actualizar el estado del contexto manteniendo los otros filtros y searchTerm
      updateState({
        filter: {
          ...state.filter,
          table_name: tableName,
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div className="d-flex align-items-center gap-2 mb-4">
      <span className="text-gray-600 fw-semibold me-2">Filtrar por tabla:</span>
      <div className="d-flex flex-wrap gap-2">
        {TABLE_OPTIONS.map((table) => {
          const isActive = currentTable === table.value;
          return (
            <button
              key={table.value}
              type="button"
              className={`btn btn-sm ${
                isActive
                  ? "btn-primary"
                  : "btn-light-primary"
              }`}
              onClick={() => handleTableChange(table.value)}
              style={{
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
              }}
            >
              {table.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

