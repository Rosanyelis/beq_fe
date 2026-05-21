import { FC, useContext, useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  createResponseContext,
  initialQueryResponse,
  initialQueryState,
  PaginationState,
  stringifyRequestQuery,
  WithChildren,
} from "../../../../_metronic/helpers";

// asegurate de que importas del contexto correcto
import { useQueryRequest } from "./QueryRequestProvider";
import { IListItem } from "../../../../domain/models/admin/variableUnifere/ModuleModel";
import { getAll } from "../../../../application/useCases/admin/variableUnifere/getAll";

// pasos para crear el contexto
// 1 ListItem es la interfaz de list item a listar ingrese a la interfaz para que vea el ejemplo
// 2 queryKey hay que cambiarlo por
// queryFn coloca la funcion que trae los datos y le pasas las query

const QueryResponseContext = createResponseContext<IListItem>(initialQueryResponse);
const QueryResponseProvider: FC<WithChildren> = ({ children }) => {
  const { state } = useQueryRequest();
  const [query, setQuery] = useState<string>(stringifyRequestQuery(state));
  const updatedQuery = useMemo(() => stringifyRequestQuery(state), [state]);
  useEffect(() => {
    if (query !== updatedQuery) {
      setQuery(updatedQuery);
    }
  }, [updatedQuery]);

  // Llamar a la API para obtener los registros de variableUnifere
  const {
    isFetching,
    refetch,
    data: response,
  } = useQuery({
    queryKey: [`variableUnifere-${query}`, state.filter?.table_name], // incluir table_name para invalidaciones precisas
    queryFn: () => getAll({ query }),
    refetchOnWindowFocus: false,
    enabled: Boolean(state.filter?.table_name), // no consultar hasta tener table_name
  });

  return (
    <QueryResponseContext.Provider value={{ isLoading: isFetching, refetch, response, query }}>
      {children}
    </QueryResponseContext.Provider>
  );
};

// Hook para obtener el contexto de la respuesta
const useQueryResponse = () => useContext(QueryResponseContext);

// Hook para obtener los datos de la consulta
const useQueryResponseData = () => {
  const { response } = useQueryResponse();
  if (!response) {
    return [];
  }

  return response?.data || []; // Ahora retornamos los registros de variableUnifere (Data)
};

// Hook para obtener la paginación de los registros de variableUnifere
const useQueryResponsePagination = () => {
  const defaultPaginationState: PaginationState = {
    links: [],
    ...initialQueryState,
  };

  const { response } = useQueryResponse();
  if (!response) {
    return defaultPaginationState;
  }

  return {
    totalCount: response.totalCount,
    page: response.page,
    pageSize: response.pageSize,
  };
};

// Hook para obtener el estado de carga
const useQueryResponseLoading = (): boolean => {
  const { isLoading } = useQueryResponse();
  return isLoading;
};

export {
  QueryResponseProvider,
  useQueryResponse,
  useQueryResponseData,
  useQueryResponsePagination,
  useQueryResponseLoading,
};
