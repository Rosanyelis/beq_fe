/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useState } from "react";
import {
  initialQueryState,
  KTIcon,
  useDebounce,
} from "../../../../../../../_metronic/helpers";
import { useQueryRequest } from "../../../../../../../presentation/context/security/profile";

const UsersListSearchComponent = () => {
  const { updateState } = useQueryRequest();
  const [searchTerm, setSearchTerm] = useState<string>("");
  // Debounce search term so that it only gives us latest value ...
  // ... if searchTerm has not been updated within last 500ms.
  // The goal is to only have the API call fire when user stops typing ...
  // ... so that we aren't hitting our API rapidly.
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  // Effect for API call
  useEffect(
    () => {
      if (debouncedSearchTerm !== undefined && searchTerm !== undefined) {
        updateState({ searchTerm: debouncedSearchTerm, ...initialQueryState });
      }
    },
    [debouncedSearchTerm], // Only call effect if debounced search term changes
    // More details about useDebounce: https://usehooks.com/useDebounce/
  );

  const clearSearch = () => {
    setSearchTerm("");
  };

  return (
    <div className="card-title">
      <div className="d-flex align-items-center position-relative my-1">
        <KTIcon
          iconName="profile-circle"
          className="fs-1 position-absolute ms-6"
        />
        <input
          type="text"
          data-kt-user-table-filter="search"
          className="form-control form-control-solid w-100 w-sm-250px w-lg-350px ps-14"
          placeholder="Buscar"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button
            type="button"
            className="btn btn-clear position-absolute end-0 pe-3"
            onClick={clearSearch}
          >
            <KTIcon iconName="cross" className="fs-2" />
          </button>
        )}
      </div>
    </div>
  );
};

export { UsersListSearchComponent };
