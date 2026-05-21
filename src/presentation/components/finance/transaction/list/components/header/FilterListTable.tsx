import { useEffect, useState } from "react";
import { initialQueryState, KTIcon, useDebounce } from "../../../../../../../_metronic/helpers";
import { useQueryRequest } from "../../../../../../context/finance/transaction/QueryRequestProvider";
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
import { formatDateForBackendFilter } from "../../../../../../../../utils/formatDateForBackendFilter";
import { DatePickerField } from "../../../../../shared/usePrimary/DatePickerField.tsx";

export const FilterListTable = () => {
  const { updateState } = useQueryRequest();
  const { notificationService } = useAlertContext();
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [dateState, setDateState] = useState<any>({
    dateStart: null,
    dateFinish: null,
  });
  const [isAdvancedSearchVisible, setAdvancedSearchVisible] = useState<boolean>(false);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    const { dateStart, dateFinish } = dateState;
    if (dateStart && dateFinish && dateFinish < dateStart) {
      notificationService.error("La fecha de fin no puede ser antes de la fecha de inicio.");
      setDateState({ ...dateState, dateFinish: null });
    }
  }, [dateState]);

  const handleMainSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value === "") clearAllFilters();
  };

  const handleDateChange = (dates: string, type: string) => {
    setDateState({ ...dateState, [type]: dates[0] });
  };

  const handleSubmit = () => {
    updateState({
      searchTerm: debouncedSearchTerm,
      filter: {
        startDate: formatDateForBackendFilter(dateState.dateStart),
        endDate: formatDateForBackendFilter(dateState.dateFinish),
      },
      ...initialQueryState,
    });
  };

  useEffect(() => {
    if (debouncedSearchTerm?.length === 0) return;
    handleSubmit();
  }, [debouncedSearchTerm]);

  const clearAllFilters = () => {
    setSearchTerm("");
    setDateState({ dateStart: null, dateFinish: null });
    updateState({
      searchTerm: "",
      filter: {},
      ...initialQueryState,
    });
  };

  const toggleAdvancedSearch = () => {
    setAdvancedSearchVisible(!isAdvancedSearchVisible);
  };

  return (
    <div className="card-title">
      <div style={{ marginTop: "2rem" }}>
        <div className="card-body d-md-flex align-items-center gap-4">
          <div className="d-flex align-items-center position-relative my-1">
            <KTIcon iconName="magnifier" className="fs-1 position-absolute ms-6" />
            <input
              type="text"
              className="form-control form-control-solid w-100 w-sm-250px w-lg-550px ps-14"
              placeholder="Buscar"
              value={searchTerm}
              onChange={handleMainSearchChange}
            />
            {searchTerm && (
              <button
                className="btn btn-icon btn-sm btn-active-light-primary position-absolute end-0 me-4"
                onClick={clearAllFilters}
              >
                <KTIcon iconName="cross" className="fs-2" />
              </button>
            )}
          </div>
          <h5
            className="text-gray-800 text-hover-primary user-select-none text-center mt-4"
            onClick={toggleAdvancedSearch}
            style={{ cursor: "pointer" }}
          >
            {isAdvancedSearchVisible ? "Ocultar búsqueda avanzada" : "Búsqueda avanzada"}
          </h5>
        </div>
      </div>

      <div className={`advanced-search-container ${isAdvancedSearchVisible ? "visible" : "hidden"}`}>
        <div className="card-body py-4 row my-1 gap-4">
          <div className="separator separator-dashed mt-2 mb-6"></div>
          <DatePickerField
            label="Fecha inicio"
            value={dateState.dateStart}
            onChange={(dates: any) => handleDateChange(dates, "dateStart")}
          />
          <DatePickerField
            label="Fecha fin"
            value={dateState.dateFinish}
            onChange={(dates: any) => handleDateChange(dates, "dateFinish")}
          />
          <div className="d-flex justify-content-end align-items-center my-4 gap-4">
            <button className="btn btn-light" onClick={clearAllFilters}>
              Limpiar filtros
            </button>
            <button className="btn btn-primary" onClick={handleSubmit}>
              Buscar
            </button>
          </div>
          <div className="separator separator-dashed mt-2 mb-6"></div>
        </div>
      </div>
    </div>
  );
};

