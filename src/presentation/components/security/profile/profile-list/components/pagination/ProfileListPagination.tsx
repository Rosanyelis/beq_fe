import { useEffect, useState } from "react";
import { Pagination } from "../../../../../../../presentation/components/shared/Pagination";
import {
  useQueryRequest,
  useQueryResponse,
  useQueryResponseLoading,
} from "../../../../../../../presentation/context/security/profile";
import { usePagination } from "../../../../../../../presentation/hooks/shared/usePagination";
import { useQueryResponsePagination } from "../../../../../../../presentation/context/security/profile";
const ProfileListPagination = () => {
  const isLoading = useQueryResponseLoading();
  const { updateState } = useQueryRequest();
  const { response } = useQueryResponse();
  const { pageSize: initialPageSize, currentPage: initialCurrentPage } = usePagination(useQueryResponsePagination);

  const [pageSize, setPageSize] = useState(initialPageSize);
  const [currentPage, setCurrentPage] = useState(initialCurrentPage);

  const totalCount = response?.totalCount || 0;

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

export { ProfileListPagination };
