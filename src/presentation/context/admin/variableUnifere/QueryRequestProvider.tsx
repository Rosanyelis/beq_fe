/* eslint-disable react-refresh/only-export-components */
import { FC, useState, createContext, useContext, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { QueryState, QueryRequestContextProps, initialQueryRequest, WithChildren } from "../../../../_metronic/helpers";
import { TABLE_OPTIONS } from "../../../../domain/models/admin/variableUnifere/ModuleModel";

const QueryRequestContext = createContext<QueryRequestContextProps>(initialQueryRequest);

const QueryRequestProvider: FC<WithChildren> = ({ children }) => {
  const [searchParams] = useSearchParams();
  const DEFAULT_TABLE = TABLE_OPTIONS.find((opt) => opt.value === "admin_type_model")?.value || TABLE_OPTIONS[TABLE_OPTIONS.length - 1].value;
  
  // Inicializar el estado con el table_name de la URL desde el inicio
  const urlTableName = searchParams.get("table_name") || DEFAULT_TABLE;
  const [state, setState] = useState<QueryState>({
    ...initialQueryRequest.state,
    filter: {
      table_name: urlTableName,
    },
  });

  // Sincronizar table_name de la URL con el estado cuando cambie
  useEffect(() => {
    const currentTableName = searchParams.get("table_name") || DEFAULT_TABLE;
    setState((prevState) => {
      // Solo actualizar si realmente cambió
      if (prevState.filter?.table_name === currentTableName) {
        return prevState;
      }
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          table_name: currentTableName,
        },
      };
    });
  }, [searchParams, DEFAULT_TABLE]);

  const updateState = (updates: Partial<QueryState>) => {
    setState((prevState) => {
      const updatedState = { ...prevState, ...updates } as QueryState;
      return updatedState;
    });
  };

  return <QueryRequestContext.Provider value={{ state, updateState }}>{children}</QueryRequestContext.Provider>;
};

const useQueryRequest = () => useContext(QueryRequestContext);
export { QueryRequestProvider, useQueryRequest };
