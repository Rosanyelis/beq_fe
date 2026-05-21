import { useEffect, useState } from "react";
import { initialQueryState, KTIcon, useDebounce } from "../../../../../../../_metronic/helpers";
import { useQueryRequest } from "../../../../../../context/admin/equipment/QueryRequestProvider";
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
import { formatDateForBackendFilter } from "../../../../../../../../utils/formatDateForBackendFilter";
import generalUseCases from "../../../../../../../application/useCases/general/general";
import { AutoCompleteInput } from "../../../../../shared/usePrimary/AutoCompleteInput";
import { IFilterState } from "../../../../../../../domain/models/generalModel";
import { DatePickerField } from "../../../../../shared/usePrimary/DatePickerField";
import VR from "../../../../../../../application/useCases/general/general";
import { useQuery } from "@tanstack/react-query";
import { getAll } from "../../../../../../../application/useCases/admin/client/getAll";
export const FilterListTable = () => {
  const { updateState } = useQueryRequest();
  const { notificationService } = useAlertContext();

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [dateState, setDateState] = useState<any>({ dateStart: null, dateFinish: null });
  const [isActive, setIsActive] = useState<IFilterState>({ value: null, name: "" });
  const [isAdvancedSearchVisible, setAdvancedSearchVisible] = useState<boolean>(false);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    const { dateStart, dateFinish } = dateState;
    if (dateStart && dateFinish && dateFinish < dateStart) {
      notificationService.error("La fecha de fin no puede ser antes de la fecha de inicio.");
      setDateState({ ...dateState, dateFinish: null });
    }
  }, [dateState]);
  const [brand_id, setBrandId] = useState<IFilterState>({ value: null, name: "" });
  const [category, setCategory] = useState<IFilterState>({ value: null, name: "" });
  const [client_id, setClientId] = useState<IFilterState>({ value: null, name: "" });
  const [model_id, setModelId] = useState<IFilterState>({ value: null, name: "" });

  const handleMainSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value === "") clearAllFilters();
  };

  const handleDateChange = (dates: string, type: string) => {
    setDateState({ ...dateState, [type]: dates[0] });
  };
  const { data: brands } = useQuery({
    queryKey: ["brands"],
    queryFn: () => VR.getVariableUnifereListUseCase("admin_type_brand"),
  });
  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => VR.getVariableUnifereListUseCase("admin_type_category_product"),
  });
  const { data: models } = useQuery({
    queryKey: ["models"],
    queryFn: () => VR.getVariableUnifereListUseCase("admin_type_model"),
  });
  const { data: clients } = useQuery({
    queryKey: ["clients"],
    queryFn: () => getAll({ query: "isActive=true" }),
  });

  const handleSubmit = () => {
    updateState({
      searchTerm: debouncedSearchTerm,
      filter: {
        isActive: isActive.value !== null ? (isActive.value == "1" ? true : false) : null,
        startDate: formatDateForBackendFilter(dateState.dateStart),
        endDate: formatDateForBackendFilter(dateState.dateFinish),
        brandId: brand_id.value !== null ? brand_id.value : null,
        categoryId: category.value !== null ? category.value : null,
        clientId: client_id.value !== null ? client_id.value : null,
        modelId: model_id.value !== null ? model_id.value : null,
      },
      ...initialQueryState,
    });
  };
  useEffect(() => {
    if (debouncedSearchTerm?.length === 0) return;
    handleSubmit()
  }, [debouncedSearchTerm]);
  const clearAllFilters = () => {
    setSearchTerm("");
    setDateState({ dateStart: null, dateFinish: null });
    setIsActive({ value: "", name: "" });
    updateState({ searchTerm: "", filter: {}, ...initialQueryState });
    setBrandId({ value: null, name: "" });
    setCategory({ value: null, name: "" });
    setClientId({ value: null, name: "" });
    setModelId({ value: null, name: "" });
  };

  const toggleAdvancedSearch = () => setAdvancedSearchVisible(!isAdvancedSearchVisible);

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

          <AutoCompleteInput
            options={
              generalUseCases
                .getActiveStatusListUseCase()
                .map((item: any) => ({ value: item.value, name: item.name })) || []
            }
            label="Estado"
            value={isActive}
            onChange={setIsActive}
          />
          <AutoCompleteInput
            options={brands?.map((item: any) => ({ value: item.value, name: item.name })) || []}
            label="Marca"
            value={brand_id}
            onChange={setBrandId}
          />
          <AutoCompleteInput
            options={categories?.map((item: any) => ({ value: item.value, name: item.name })) || []}
            label="Categoría"
            value={category}
            onChange={setCategory}
          />
          <AutoCompleteInput
            options={clients?.data?.map((item: any) => ({ value: item.id, name: `${item.name} - ${item.document_type_name} ${item.document_number}` })) || []}
            label="Cliente"
            value={client_id}
            onChange={setClientId}
          />
          <AutoCompleteInput
            options={models?.map((item: any) => ({ value: item.value, name: item.name })) || []}
            label="Modelo"
            value={model_id}
            onChange={setModelId}
          />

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
