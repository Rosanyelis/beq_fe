import { useEffect, useState } from "react";
// Helpers
import { initialQueryState, KTIcon, useDebounce } from "../../../../../../../_metronic/helpers/index.ts";
// Librerias
// Contexto # asegurate de usar el context correcto
import { useQueryRequest } from "../../../../../../context/admin/product/QueryRequestProvider.tsx";
// Componentes
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext.ts";
// utils
import { formatDateForBackendFilter } from "../../../../../../../../utils/formatDateForBackendFilter.ts";
// useCases
import VG from "../../../../../../../application/useCases/general/general.ts";
import { AutoCompleteInput } from "../../../../../shared/usePrimary/AutoCompleteInput.tsx";
// interfaces
import { IFilterState } from "../../../../../../../domain/models/generalModel.ts";
import { DatePickerField } from "../../../../../shared/usePrimary/DatePickerField.tsx";
import { useQuery } from "@tanstack/react-query";

export const FilterListTable = () => {
  // Contexto para los filtros
  const { updateState } = useQueryRequest();

  // componente para las notificaciones
  const { notificationService } = useAlertContext();

  // Estados de búsqueda y filtros
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [dateState, setDateState] = useState<any>({
    dateStart: null,
    dateFinish: null,
  });
  const [isActive, setIsActive] = useState<IFilterState>({ value: null, name: "" });
  const [category, setCategory] = useState<IFilterState>({ value: null, name: "" });
  const [brand, setBrand] = useState<IFilterState>({ value: null, name: "" });
  const [model, setModel] = useState<IFilterState>({ value: null, name: "" });
  // Estado para el buscador avanzado
  const [isAdvancedSearchVisible, setAdvancedSearchVisible] = useState<boolean>(false);

  // Debounce para el buscador, retarda la ejecución de la función
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const { data: categoriesList } = useQuery({
    queryKey: ["categories"],
    queryFn: () => VG.getVariableUnifereListUseCase("admin_type_category_product"),
  });
  const { data: brandsList } = useQuery({
    queryKey: ["brands"],
    queryFn: () => VG.getVariableUnifereListUseCase("admin_type_brand"),
  });
  const { data: modelsList } = useQuery({
    queryKey: ["models"],
    queryFn: () => VG.getVariableUnifereListUseCase("admin_type_model"),
  });

  // Validación de fechas
  useEffect(() => {
    const { dateStart, dateFinish } = dateState;
    if (dateStart && dateFinish && dateFinish < dateStart) {
      notificationService.error("La fecha de fin no puede ser antes de la fecha de inicio.");
      setDateState({ ...dateState, dateFinish: null });
    }
  }, [dateState]);

  // Handlers
  const handleMainSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value === "") clearAllFilters();
  };

  const handleDateChange = (dates: string, type: string) => {
    setDateState({ ...dateState, [type]: dates[0] });
  };

  // aqui se envian los filtros al backend
  const handleSubmit = () => {
    // debes entrar a src\_metronic\helpers\crud-helper\models.ts y agregar los filtros que desees
    updateState({
      searchTerm: debouncedSearchTerm,
      filter: {
        isActive: isActive.value !== null ? (isActive.value == "1" ? true : false) : null,
        startDate: formatDateForBackendFilter(dateState.dateStart),
        endDate: formatDateForBackendFilter(dateState.dateFinish),
        categoryId: category.value !== null ? category.value : null,
        brandId: brand.value !== null ? brand.value : null,
        modelId: model.value !== null ? model.value : null,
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
    setIsActive({ value: "", name: "" });
    setCategory({ value: null, name: "" });
    setBrand({ value: null, name: "" });
    setModel({ value: null, name: "" });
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

      {/* Búsqueda avanzada */}
      <div className={`advanced-search-container ${isAdvancedSearchVisible ? "visible" : "hidden"}`}>
        <div className="card-body py-4 row my-1 gap-4">
          <div className="separator separator-dashed mt-2 mb-6"></div>

          {/* Filtro de categoría */}

          <AutoCompleteInput
            options={
              categoriesList?.map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            } // donde `status` es tu lista de opciones
            label="Categoría"
            value={category}
            onChange={setCategory}
          />

          {/* Filtro de marca */}

          <AutoCompleteInput
            options={
              brandsList?.map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            } // donde `status` es tu lista de opciones
            label="Marca"
            value={brand}
            onChange={setBrand}
          />

          {/* Filtro de modelo */}

          <AutoCompleteInput
            options={
              modelsList?.map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            } // donde `status` es tu lista de opciones
            label="Modelo"
            value={model}
            onChange={setModel}
          />

          {/* Filtro de estado de activo o inactivo */}

          <AutoCompleteInput
            options={
              VG.getActiveStatusListUseCase(true).map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            } // donde `status` es tu lista de opciones
            label="Estado"
            value={isActive}
            onChange={setIsActive}
          />

          {/* Fecha inicio */}
          <DatePickerField
            label="Fecha inicio"
            value={dateState.dateStart}
            onChange={(dates: any) => handleDateChange(dates, "dateStart")}
          />

          {/* Fecha fin */}
          <DatePickerField
            label="Fecha fin"
            value={dateState.dateFinish}
            onChange={(dates: any) => handleDateChange(dates, "dateFinish")}
          />

          {/* Botones */}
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
