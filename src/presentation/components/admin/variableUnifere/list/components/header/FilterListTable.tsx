import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
// Helpers
import { initialQueryState, KTIcon, useDebounce } from "../../../../../../../_metronic/helpers/index.ts";
// Librerias
// Contexto # asegurate de usar el context correcto
import { useQueryRequest } from "../../../../../../context/admin/variableUnifere/QueryRequestProvider.tsx";
// Componentes
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext.ts";
// utils
import { formatDateForBackendFilter } from "../../../../../../../../utils/formatDateForBackendFilter.ts";
// useCases
import generalUseCases from "../../../../../../../application/useCases/general/general.ts";
import { AutoCompleteInput } from "../../../../../shared/usePrimary/AutoCompleteInput.tsx";
// interfaces
import { IFilterState } from "../../../../../../../domain/models/generalModel.ts";
import { DatePickerField } from "../../../../../shared/usePrimary/DatePickerField.tsx";
import { TABLE_OPTIONS } from "../../../../../../../domain/models/admin/variableUnifere/ModuleModel.ts";


export const FilterListTable = () => {
  // Contexto para los filtros
  const { updateState, state } = useQueryRequest();
  const [searchParams, setSearchParams] = useSearchParams();

  // componente para las notificaciones
  const { notificationService } = useAlertContext();

  // Constante para la tabla por defecto (usar el último elemento que es "admin_type_model")
  const DEFAULT_TABLE = TABLE_OPTIONS.find((opt) => opt.value === "admin_type_model") || TABLE_OPTIONS[TABLE_OPTIONS.length - 1];

  // Estados de búsqueda y filtros
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [dateState, setDateState] = useState<any>({
    dateStart: null,
    dateFinish: null,
  });
  const [isActive, setIsActive] = useState<IFilterState>({ value: null, name: "" });
  // Inicializar con la tabla por defecto
  const [tableName, setTableName] = useState<IFilterState>({ 
    value: DEFAULT_TABLE.value, 
    name: DEFAULT_TABLE.name 
  });

  // Estado para el buscador avanzado
  const [isAdvancedSearchVisible, setAdvancedSearchVisible] = useState<boolean>(false);

  // Referencias para evitar bucles infinitos
  const isUpdatingFromUrlRef = useRef<boolean>(false);
  const previousUrlTableRef = useRef<string | null>(null);

  // Debounce para el buscador, retarda la ejecución de la función
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // Inicializar el filtro con table_name por defecto al montar el componente
  useEffect(() => {
    // Si no hay table_name en el estado, inicializarlo con el valor por defecto
    if (!state.filter?.table_name) {
      updateState({
        filter: {
          ...state.filter,
          table_name: DEFAULT_TABLE.value,
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sincronizar tableName desde los searchParams
  useEffect(() => {
    let urlTableName = searchParams.get("table_name");
    
    // Si no hay table_name en la URL, agregarlo automáticamente con el valor por defecto
    if (!urlTableName) {
      urlTableName = DEFAULT_TABLE.value;
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.set("table_name", urlTableName);
      isUpdatingFromUrlRef.current = true;
      setSearchParams(newSearchParams, { replace: true });
      previousUrlTableRef.current = urlTableName;
      return; // El useEffect se ejecutará de nuevo con el nuevo parámetro
    }
    
    // Evitar actualizaciones innecesarias si el valor no cambió
    if (previousUrlTableRef.current === urlTableName) {
      return;
    }
    
    previousUrlTableRef.current = urlTableName;
    isUpdatingFromUrlRef.current = true;
    
    // Buscar la opción correspondiente
    const tableOption = TABLE_OPTIONS.find((opt) => opt.value === urlTableName);
    const newTableName = tableOption 
      ? { value: tableOption.value, name: tableOption.name }
      : { value: DEFAULT_TABLE.value, name: DEFAULT_TABLE.name };
    
    // Solo actualizar si el valor realmente cambió
    if (tableName.value !== newTableName.value) {
      setTableName(newTableName);
    }
    
    // Si la tabla en la URL no es válida, actualizar la URL
    if (!tableOption) {
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.set("table_name", DEFAULT_TABLE.value);
      setSearchParams(newSearchParams, { replace: true });
    }
    
    // Resetear el flag después de que React procese el cambio
    // Usamos requestAnimationFrame para asegurarnos de que se ejecute después del render
    requestAnimationFrame(() => {
      isUpdatingFromUrlRef.current = false;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Sincronizar la URL cuando cambie tableName desde el filtro avanzado
  useEffect(() => {
    // No actualizar si el cambio viene de la sincronización desde la URL
    if (isUpdatingFromUrlRef.current) {
      return;
    }
    
    // Solo actualizar si el tableName cambió y tiene un valor
    if (tableName.value) {
      const currentUrlTable = searchParams.get("table_name");
      const tableValue = String(tableName.value);
      
      // Solo actualizar si el valor es diferente
      if (tableValue !== currentUrlTable) {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set("table_name", tableValue);
        setSearchParams(newSearchParams, { replace: true });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tableName.value]);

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
    // Siempre usar una tabla por defecto si no hay ninguna seleccionada
    const selectedTableName = tableName.value || DEFAULT_TABLE.value;
    
    const filters: any = {
      isActive: isActive.value !== null ? (isActive.value == "1" ? true : false) : null,
      startDate: formatDateForBackendFilter(dateState.dateStart),
      endDate: formatDateForBackendFilter(dateState.dateFinish),
      table_name: selectedTableName,
    };

    updateState({
      searchTerm: debouncedSearchTerm,
      filter: filters,
      ...initialQueryState,
    });
  };
  useEffect(() => {
    handleSubmit();
    if (debouncedSearchTerm?.length === 0) return;
    handleSubmit()
  }, [debouncedSearchTerm]);

  const clearAllFilters = () => {
    setSearchTerm("");
    setDateState({ dateStart: null, dateFinish: null });
    setIsActive({ value: null, name: "" });
    // Restablecer a la tabla por defecto en lugar de null
    setTableName({ value: DEFAULT_TABLE.value, name: DEFAULT_TABLE.name });
    updateState({
      searchTerm: "",
      filter: {
        table_name: DEFAULT_TABLE.value,
      },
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

          {/* Filtro de tabla */}
          <AutoCompleteInput
            options={TABLE_OPTIONS}
            label="Tipo de Tabla"
            value={tableName}
            onChange={setTableName}
          />

          {/* Filtro de estado de activo o inactivo */}
          <AutoCompleteInput
            options={
              generalUseCases.getActiveStatusListUseCase().map((item: any) => ({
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
