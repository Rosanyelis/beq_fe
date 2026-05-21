import { PaginationState } from "../../../_metronic/helpers";

export const usePagination = (useQueryResponsePagination: () => PaginationState) => {
  const pagination = useQueryResponsePagination();
  const pageSize = pagination.pageSize || 10;
  const currentPage = pagination.page || 1;

  return {
    pageSize,
    currentPage,
    totalPages: Math.ceil(pagination.totalCount! / pageSize),
  };
};
