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

import { useQueryRequest } from "./QueryRequestProvider";
import { IListItem } from "../../../../domain/models/admin/product/ModuleModel";
import { getAll } from "../../../../application/useCases/admin/product/getAll";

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

  const { isFetching, refetch, data: response } = useQuery({
    queryKey: [`product-${query}`],
    queryFn: () => getAll({ query }),
    refetchOnWindowFocus: false,
  });

  return (
    <QueryResponseContext.Provider value={{ isLoading: isFetching, refetch, response, query }}>
      {children}
    </QueryResponseContext.Provider>
  );
};

const useQueryResponse = () => useContext(QueryResponseContext);

const useQueryResponseData = () => {
  const { response } = useQueryResponse();
  if (!response) {
    return [];
  }
  return response?.data || [];
};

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
    totalCount: response.totalCount || response.total || 0,
    page: response.page,
    pageSize: response.pageSize,
  };
};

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


