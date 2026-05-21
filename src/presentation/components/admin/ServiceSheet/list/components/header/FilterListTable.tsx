import { useEffect, useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
// Helpers
import {
  initialQueryState,
  KTIcon,
  useDebounce,
} from "../../../../../../../_metronic/helpers/index.ts";
// Librerias
// Contexto # asegurate de usar el context correcto
import { useQueryRequest } from "../../../../../../context/admin/ServiceSheet/QueryRequestProvider.tsx";
// Componentes
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext.ts";
// utils
import { formatDateForBackendFilter } from "../../../../../../../../utils/formatDateForBackendFilter.ts";
// useCases
import generalUseCases from "../../../../../../../application/useCases/general/general.ts";
import { getAll as getAllClients } from "../../../../../../../application/useCases/admin/client/getAll.ts";
import { getAll as getAllEquipment } from "../../../../../../../application/useCases/admin/equipment/getAll.ts";
import { AutoCompleteInput } from "../../../../../shared/usePrimary/AutoCompleteInput.tsx";
// interfaces
import { IFilterState } from "../../../../../../../domain/models/generalModel.ts";
import { DatePickerField } from "../../../../../shared/usePrimary/DatePickerField.tsx";
import { getSelectedStoreId } from "../../../../../../../app/components/StoreSelector";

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
  const [deliveryDateState, setDeliveryDateState] = useState<any>({
    dateStart: null,
    dateFinish: null,
  });
  const [isActive, setIsActive] = useState<IFilterState>({
    value: null,
    name: "",
  });
  const [clientId, setClientId] = useState<IFilterState>({
    value: null,
    name: "",
  });
  // COMENTADO: Selector de tienda
  // const [storeId, setStoreId] = useState<IFilterState>({
  //   value: null,
  //   name: "",
  // });
  // COMENTADO: Selector de equipo
  // const [equipmentId, setEquipmentId] = useState<IFilterState>({
  //   value: null,
  //   name: "",
  // });
  const [statusProcess, setStatusProcess] = useState<IFilterState>({
    value: null,
    name: "",
  });

  // Estado para el buscador avanzado
  const [isAdvancedSearchVisible, setAdvancedSearchVisible] =
    useState<boolean>(false);

  // Debounce para el buscador, retarda la ejecución de la función
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // Queries para obtener las listas de filtros
  const { data: clientsData } = useQuery({
    queryKey: ["clients-filter-service-sheet"],
    queryFn: () =>
      getAllClients({ query: "isActive=true&limit=50000000&page=1" }),
  });

  // COMENTADO: Query de tiendas
  // const { data: storesList } = useQuery({
  //   queryKey: ["stores-filter-service-sheet"],
  //   queryFn: () => generalUseCases.getStoresListUseCase(),
  // });

  // COMENTADO: Query de equipos
  // const { data: equipmentData } = useQuery({
  //   queryKey: [`equipment-filter-service-sheet-${clientId.value}`],
  //   queryFn: () =>
  //     getAllEquipment({
  //       query: `isActive=true&limit=50000000&page=1${
  //         clientId.value ? `&clientId=${clientId.value}` : ""
  //       }`,
  //     }),
  //   enabled: !!clientId.value,
  // });

  // Validación de fechas
  useEffect(() => {
    const { dateStart, dateFinish } = dateState;
    if (dateStart && dateFinish && dateFinish < dateStart) {
      notificationService.error(
        "La fecha de fin no puede ser antes de la fecha de inicio."
      );
      setDateState({ ...dateState, dateFinish: null });
    }
  }, [dateState]);

  // Validación de fechas de entrega
  useEffect(() => {
    const { dateStart, dateFinish } = deliveryDateState;
    if (dateStart && dateFinish && dateFinish < dateStart) {
      notificationService.error(
        "La fecha de fin de entrega no puede ser antes de la fecha de inicio."
      );
      setDeliveryDateState({ ...deliveryDateState, dateFinish: null });
    }
  }, [deliveryDateState]);

  // COMENTADO: Lógica de preselección de tienda
  // // Ref para rastrear si la tienda fue preseleccionada automáticamente
  // const autoSelectedStoreRef = useRef<number | string | null>(null);

  // // Preseleccionar tienda desde localStorage solo en el value del select
  // useEffect(() => {
  //   if (!storesList || storeId.value !== null) return; // Solo si no hay valor ya establecido
  //   const savedStoreId = getSelectedStoreId();
  //   if (!savedStoreId) return;
  //   const matched = storesList.find(
  //     (s: any) => String(s.prefix_id) === String(savedStoreId)
  //   );
  //   if (matched) {
  //     // Usar el mismo valor que se usa en las opciones del select (item.id o item.prefix_id)
  //     const valueToUse = (matched as any).id ?? matched.prefix_id;
  //     autoSelectedStoreRef.current = valueToUse;
  //     setStoreId({ value: valueToUse, name: matched.name || `ID: ${valueToUse}` });
  //   }
  // }, [storesList]);

  // // Aplicar filtro automáticamente cuando se preselecciona la tienda
  // useEffect(() => {
  //   if (storeId.value && autoSelectedStoreRef.current === storeId.value) {
  //     // Aplicar el filtro con el valor actualizado
  //     updateState({
  //       searchTerm: debouncedSearchTerm,
  //       filter: {
  //         isActive:
  //           isActive.value !== null
  //             ? isActive.value == "1"
  //               ? true
  //               : false
  //             : null,
  //         startDate: formatDateForBackendFilter(dateState.dateStart),
  //         endDate: formatDateForBackendFilter(dateState.dateFinish),
  //         deliveryStartDate: formatDateForBackendFilter(deliveryDateState.dateStart),
  //         deliveryEndDate: formatDateForBackendFilter(deliveryDateState.dateFinish),
  //         clientId: clientId.value,
  //         storeId: storeId.value,
  //         vehicle_id: equipmentId.value,
  //         statusProcess: statusProcess.value ? String(statusProcess.value) : null,
  //       },
  //       ...initialQueryState,
  //     });
  //     // Limpiar la referencia para que no se ejecute de nuevo
  //     autoSelectedStoreRef.current = null;
  //   }
  // }, [storeId.value]);

  // Handlers
  const handleMainSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value === "") clearAllFilters();
  };

  const handleDateChange = (dates: string, type: string) => {
    setDateState({ ...dateState, [type]: dates[0] });
  };

  const handleDeliveryDateChange = (dates: string, type: string) => {
    setDeliveryDateState({ ...deliveryDateState, [type]: dates[0] });
  };

  // aqui se envian los filtros al backend
  const handleSubmit = () => {
    // debes entrar a src\_metronic\helpers\crud-helper\models.ts y agregar los filtros que desees
    updateState({
      searchTerm: debouncedSearchTerm,
      filter: {
        isActive:
          isActive.value !== null
            ? isActive.value == "1"
              ? true
              : false
            : null,
        startDate: formatDateForBackendFilter(dateState.dateStart),
        endDate: formatDateForBackendFilter(dateState.dateFinish),
        deliveryStartDate: formatDateForBackendFilter(deliveryDateState.dateStart),
        deliveryEndDate: formatDateForBackendFilter(deliveryDateState.dateFinish),
        clientId: clientId.value,
        // storeId: storeId.value, // COMENTADO: Selector de tienda
        // vehicle_id: equipmentId.value, // COMENTADO: Selector de equipo
        statusProcess: statusProcess.value ? String(statusProcess.value) : null,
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
    setDeliveryDateState({ dateStart: null, dateFinish: null });
    setIsActive({ value: null, name: "" });
    setClientId({ value: null, name: "" });
    // setStoreId({ value: null, name: "" }); // COMENTADO: Selector de tienda
    // setEquipmentId({ value: null, name: "" }); // COMENTADO: Selector de equipo
    setStatusProcess({ value: null, name: "" });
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
            <KTIcon
              iconName="magnifier"
              className="fs-1 position-absolute ms-6"
            />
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
            {isAdvancedSearchVisible
              ? "Ocultar búsqueda avanzada"
              : "Búsqueda avanzada"}
          </h5>
        </div>
      </div>

      {/* Búsqueda avanzada */}
      <div
        className={`advanced-search-container ${
          isAdvancedSearchVisible ? "visible" : "hidden"
        } overflow-y-auto`}
      >
        <div className="card-body py-4 row my-1 gap-4">
          <div className="separator separator-dashed mt-2 mb-6"></div>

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

          {/* Fecha inicio de entrega */}
          <DatePickerField
            label="Fecha inicio de entrega"
            value={deliveryDateState.dateStart}
            onChange={(dates: any) => handleDeliveryDateChange(dates, "dateStart")}
          />

          {/* Fecha fin de entrega */}
          <DatePickerField
            label="Fecha fin de entrega"
            value={deliveryDateState.dateFinish}
            onChange={(dates: any) => handleDeliveryDateChange(dates, "dateFinish")}
          />

          {/* Filtro de Cliente */}
          <AutoCompleteInput
            options={
              clientsData?.data?.map((item: any) => ({
                value: item.id,
                name:
                  `${item.name || ""} ${item.lastnames || ""}`.trim() ||
                  `ID: ${item.id}`,
              })) || []
            }
            label="Cliente"
            value={clientId}
            onChange={(selected) => {
              setClientId(selected);
              // COMENTADO: Limpiar equipo cuando se cambia el cliente
              // setEquipmentId({ value: null, name: "" });
            }}
          />

          {/* COMENTADO: Filtro de Tienda */}
          {/* <AutoCompleteInput
            options={
              storesList?.map((item: any) => ({
                value: item.id,
                name: item.name || `ID: ${item.id}`,
              })) || []
            }
            label="Tienda"
            value={storeId}
            onChange={setStoreId}
          /> */}

          {/* COMENTADO: Filtro de Equipo/Vehículo */}
          {/* <AutoCompleteInput
            options={
              equipmentData?.data?.map((item: any) => ({
                value: item.id,
                name: item.serial_code || `ID: ${item.id}`,
              })) || []
            }
            label="Equipo/Vehículo"
            value={equipmentId}
            onChange={setEquipmentId}
            disabled={!clientId.value}
          /> */}

          {/* Filtro de Estado de Proceso */}
          <AutoCompleteInput
            options={
              generalUseCases.getServiceSheetProcessStatusListUseCase(true).map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            }
            label="Estado de Proceso"
            value={statusProcess}
            onChange={setStatusProcess}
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
