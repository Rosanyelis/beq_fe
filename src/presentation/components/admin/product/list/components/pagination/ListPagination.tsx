import { Pagination } from "../../../../../shared/Pagination";
import { useQueryResponsePagination } from "../../../../../../context/admin/product/QueryResponseProvider";

import { usePagination } from "../../../../../../hooks/shared/usePagination";
import { useQueryResponse, useQueryResponseLoading } from "../../../../../../context/admin/product/QueryResponseProvider";
import { useQueryRequest } from "../../../../../../context/admin/product/QueryRequestProvider";
import { useEffect, useState } from "react";

export const ListPagination = () => {
  const isLoading = useQueryResponseLoading();
  const { updateState } = useQueryRequest();
  const { response } = useQueryResponse();
  const { pageSize: initialPageSize, currentPage: initialCurrentPage } = usePagination(useQueryResponsePagination);

  const [pageSize, setPageSize] = useState(initialPageSize);
  const [currentPage, setCurrentPage] = useState(initialCurrentPage);

  const totalCount = response?.totalCount || response?.total || 0;

  // Actualiza el estado local cuando cambian los valores
  useEffect(() => {
    if (response?.pageSize !== pageSize) {
      setPageSize(response?.pageSize || initialPageSize);
    }
    if (response?.page !== currentPage) {
      setCurrentPage(response?.page || initialCurrentPage);
    }
  }, [response, pageSize, currentPage, initialPageSize, initialCurrentPage]);

  const updatePage = (page: number) => {
    console.log({ page });
    if (!isLoading && currentPage !== page) {
      setCurrentPage(page);
      updateState({ page, pageSize });
    }
  };

  const updateItemsPerPage = (size: number) => {
    console.log({ size });
    if (size !== pageSize) {
      setPageSize(size);
      updateState({ page: 1, pageSize: size });
    }
  };

  console.log({
    currentPage,
    pageSize,
    totalCount,
    response,
  });

  return (
    <Pagination
      totalCount={totalCount}
      pageSize={pageSize}
      currentPage={currentPage}
      isLoading={isLoading}
      updatePage={updatePage}
      updateItemsPerPage={updateItemsPerPage}
    />
  );
};

