import { FC } from "react";
import { KTIcon } from "../../../_metronic/helpers";

type PaginationProps = {
  totalCount: number;
  pageSize: number;
  currentPage: number;
  isLoading: boolean;
  updatePage: (page: number) => void;
  updateItemsPerPage: (size: number) => void;
};

const Pagination: FC<PaginationProps> = ({
  totalCount,
  pageSize,
  currentPage,
  updatePage,
  updateItemsPerPage,
}) => {
  const totalPages = Math.ceil(totalCount / pageSize);
  const hasNextPage = currentPage < totalPages && totalCount > currentPage * pageSize;
  const generatePageLinks = () => {
    const pages = [];
    const VISIBLE_PAGES = 5; // Número fijo de páginas visibles
    const startPage = Math.max(1, currentPage - Math.floor(VISIBLE_PAGES / 2));
    const endPage = Math.min(totalPages, startPage + VISIBLE_PAGES - 1);

    if (currentPage > 1) {
      pages.push(
        <li key="previous" className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
          <button className="page-link" onClick={() => updatePage(currentPage - 1)} disabled={currentPage === 1}>
            <KTIcon iconName="left" className="fs-2" />
          </button>
        </li>
      );
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <li key={i} className={`page-item ${currentPage == i ? "active" : ""}`}>
          <button className="page-link" onClick={() => updatePage(i)}>
            {i}
          </button>
        </li>
      );
    }

    if (currentPage < totalPages) {
      pages.push(
        <li key="next" className={`page-item ${!hasNextPage ? "disabled" : ""}`}>
          <button className="page-link" onClick={() => updatePage(currentPage + 1)} disabled={!hasNextPage}>
            <KTIcon iconName="right" className="fs-2" />
          </button>
        </li>
      );
    }

    return pages;
  };

  return (
    <div className="row g-3 mb-5">
      <div className="col-6 col-md-5 d-flex align-items-center">
        <div>
          <select
            id="itemsPerPage"
            className="form-select form-select-sm"
            value={pageSize}
            onChange={(e) => updateItemsPerPage(parseInt(e.target.value))}
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="30">30</option>
            <option value="50">50</option>
          </select>
        </div>
        <span className="ms-2 text-gray-600 fs-5">
          Mostrando {Math.min(currentPage * pageSize, totalCount)} de {totalCount}
        </span>
      </div>

      <div className="col-6 col-md-7 d-flex justify-content-end">
        <ul className="pagination">{generatePageLinks()}</ul>
      </div>
    </div>
  );
};

export { Pagination };
