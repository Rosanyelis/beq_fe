import { FC, useState, useEffect, useRef, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { KTIcon } from "../../../../../_metronic/helpers";
import generalUseCases from "../../../../../application/useCases/general/general";
import { getAll as getAllClients } from "../../../../../application/useCases/admin/client/getAll";
import { getAll as getAllEquipment } from "../../../../../application/useCases/admin/equipment/getAll";
import { getAll as getAllTechnicians } from "../../../../../application/useCases/security/user/getAll";
import { AutoCompleteInput } from "../../../shared/usePrimary/AutoCompleteInput";
import { IFilterState } from "../../../../../domain/models/generalModel";
import { DatePickerField } from "../../../shared/usePrimary/DatePickerField";
import { getSelectedStoreId } from "../../../../../app/components/StoreSelector";
import { useAlertContext } from "../../../../hooks/shared/useAlertContext";

interface ServiceSheetsByStateFiltersProps {
  onFiltersChange: (filters: {
    startDate?: string;
    endDate?: string;
    deliveryStartDate?: string;
    deliveryEndDate?: string;
    storeId?: number;
    technicianId?: number;
    clientId?: number;
    equipmentId?: number;
    isActive?: boolean;
  }) => void;
}

export const ServiceSheetsByStateFilters: FC<ServiceSheetsByStateFiltersProps> = ({
  onFiltersChange,
}) => {
  const { notificationService } = useAlertContext();
  const [isAdvancedSearchVisible, setAdvancedSearchVisible] = useState<boolean>(false);

  // Estados de filtros
  const [dateState, setDateState] = useState<any>({
    dateStart: null,
    dateFinish: null,
  });
  const [deliveryDateState, setDeliveryDateState] = useState<any>({
    dateStart: null,
    dateFinish: null,
  });
  
  // Ref para mantener los valores actuales de las fechas
  const dateStateRef = useRef(dateState);
  const deliveryDateStateRef = useRef(deliveryDateState);
  
  // Ref para controlar si ya se inicializaron las fechas (persiste entre re-renders)
  const hasInitializedRef = useRef(false);
  
  const [isActive, setIsActive] = useState<IFilterState>({
    value: "1", // Por defecto activo (true)
    name: "Activo",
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
  // COMENTADO: Selector de técnico
  // const [technicianId, setTechnicianId] = useState<IFilterState>({
  //   value: null,
  //   name: "",
  // });

  // Refs para mantener los valores de los filtros (evita que se pierdan al re-renderizar)
  const clientIdRef = useRef<IFilterState>(clientId);
  // const storeIdRef = useRef<IFilterState>(storeId); // COMENTADO: Selector de tienda
  // const equipmentIdRef = useRef<IFilterState>(equipmentId); // COMENTADO: Selector de equipo
  // const technicianIdRef = useRef<IFilterState>(technicianId); // COMENTADO: Selector de técnico
  const isActiveRef = useRef<IFilterState>(isActive);
  
  // Actualizar los refs cuando cambien los estados
  useEffect(() => {
    dateStateRef.current = dateState;
    deliveryDateStateRef.current = deliveryDateState;
    clientIdRef.current = clientId;
    // storeIdRef.current = storeId; // COMENTADO: Selector de tienda
    // equipmentIdRef.current = equipmentId; // COMENTADO: Selector de equipo
    // technicianIdRef.current = technicianId; // COMENTADO: Selector de técnico
    isActiveRef.current = isActive;
  }, [dateState, deliveryDateState, clientId, /* storeId, equipmentId, technicianId, */ isActive]);

  // Queries para obtener las listas de filtros
  // Configuradas para no recargarse innecesariamente (solo se cargan una vez)
  const { data: clientsData } = useQuery({
    queryKey: ["clients-filter-service-sheet-by-state"],
    queryFn: () =>
      getAllClients({ query: "isActive=true&limit=50000000&page=1" }),
    staleTime: Infinity, // Los datos nunca se consideran obsoletos
    refetchOnMount: false, // No recargar al montar
    refetchOnWindowFocus: false, // No recargar al enfocar la ventana
  });

  // COMENTADO: Query de tiendas
  // const { data: storesList } = useQuery({
  //   queryKey: ["stores-filter-service-sheet-by-state"],
  //   queryFn: () => generalUseCases.getStoresListUseCase(),
  //   staleTime: Infinity,
  //   refetchOnMount: false,
  //   refetchOnWindowFocus: false,
  // });

  // COMENTADO: Query de equipos
  // const { data: equipmentData } = useQuery({
  //   queryKey: [`equipment-filter-service-sheet-by-state-${clientId.value}`],
  //   queryFn: () =>
  //     getAllEquipment({
  //       query: `isActive=true&limit=50000000&page=1${
  //         clientId.value ? `&clientId=${clientId.value}` : ""
  //       }`,
  //     }),
  //   enabled: !!clientId.value,
  //   staleTime: Infinity,
  //   refetchOnMount: false,
  //   refetchOnWindowFocus: false,
  // });

  // COMENTADO: Query de técnicos
  // const { data: techniciansData } = useQuery({
  //   queryKey: ["technicians-filter-service-sheet-by-state"],
  //   queryFn: () =>
  //     getAllTechnicians({
  //       query: "isActive=true&limit=50000000&page=1&roleId=4",
  //     }),
  //   staleTime: Infinity,
  //   refetchOnMount: false,
  //   refetchOnWindowFocus: false,
  // });

  // Inicializar fechas SOLO UNA VEZ al montar el componente por primera vez
  // Después solo trabajará con las fechas que el usuario establezca
  useEffect(() => {
    // Si ya se inicializó, no hacer nada
    if (hasInitializedRef.current) {
      return;
    }
    
    // Intentar cargar fechas desde localStorage primero
    const savedStartDate = localStorage.getItem('serviceSheetsByState_startDate');
    const savedEndDate = localStorage.getItem('serviceSheetsByState_endDate');
    
    let firstDay: Date;
    let lastDay: Date;
    
    if (savedStartDate && savedEndDate) {
      // Usar fechas guardadas del usuario
      firstDay = new Date(savedStartDate);
      lastDay = new Date(savedEndDate);
    } else {
      // Solo inicializar con mes actual si no hay fechas guardadas
      const now = new Date();
      firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
      lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    }
    
    setDateState({
      dateStart: firstDay,
      dateFinish: lastDay,
    });
    
    // Aplicar filtros automáticamente
    const filters: any = {
      startDate: formatDateToYYYYMMDD(firstDay),
      endDate: formatDateToYYYYMMDD(lastDay),
      isActive: true, // Por defecto solo activos
    };
    onFiltersChange(filters);
    
    // Marcar como inicializado - NUNCA se volverá a ejecutar
    hasInitializedRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // COMENTADO: Preseleccionar tienda desde localStorage
  // const hasPreselectedStoreRef = useRef(false);
  // useEffect(() => {
  //   // Solo preseleccionar si:
  //   // 1. Hay lista de tiendas
  //   // 2. El storeId aún no tiene valor (null)
  //   // 3. No se ha preseleccionado antes
  //   if (!storesList || storeId.value !== null || hasPreselectedStoreRef.current) return;
  //   
  //   const savedStoreId = getSelectedStoreId();
  //   if (!savedStoreId) return;
  //   
  //   const matched = storesList.find(
  //     (s: any) => String(s.prefix_id) === String(savedStoreId) || String(s.id) === String(savedStoreId)
  //   );
  //   
  //   if (matched) {
  //     const valueToUse = (matched as any).id ?? matched.prefix_id;
  //     setStoreId({ value: valueToUse, name: matched.name || `ID: ${valueToUse}` });
  //     hasPreselectedStoreRef.current = true;
  //   }
  // }, [storesList]);

  // Validación de fechas
  useEffect(() => {
    const { dateStart, dateFinish } = dateState;
    if (dateStart && dateFinish && dateFinish < dateStart) {
      notificationService.error(
        "La fecha de fin no puede ser antes de la fecha de inicio."
      );
      setDateState({ ...dateState, dateFinish: null });
    }
  }, [dateState, notificationService]);

  // Validación de fechas de entrega
  useEffect(() => {
    const { dateStart, dateFinish } = deliveryDateState;
    if (dateStart && dateFinish && dateFinish < dateStart) {
      notificationService.error(
        "La fecha de fin de entrega no puede ser antes de la fecha de inicio."
      );
      setDeliveryDateState({ ...deliveryDateState, dateFinish: null });
    }
  }, [deliveryDateState, notificationService]);

  // Función para formatear fecha a YYYY-MM-DD
  const formatDateToYYYYMMDD = (date: Date | null): string | undefined => {
    if (!date) return undefined;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Función para aplicar filtros manualmente
  const applyFilters = () => {
    // Usar los refs para obtener los valores más actuales (evita que se pierdan)
    const currentDateState = dateStateRef.current;
    const currentDeliveryDateState = deliveryDateStateRef.current;
    const currentClientId = clientIdRef.current;
    // const currentStoreId = storeIdRef.current; // COMENTADO: Selector de tienda
    // const currentEquipmentId = equipmentIdRef.current; // COMENTADO: Selector de equipo
    // const currentTechnicianId = technicianIdRef.current; // COMENTADO: Selector de técnico
    const currentIsActive = isActiveRef.current;
    
    // Validar fechas antes de aplicar
    if (!currentDateState.dateStart || !currentDateState.dateFinish) {
      notificationService.error("Debe seleccionar ambas fechas (inicio y fin)");
      return;
    }

    if (currentDateState.dateFinish < currentDateState.dateStart) {
      notificationService.error("La fecha de fin no puede ser antes de la fecha de inicio.");
      return;
    }

    const filters: any = {
      startDate: formatDateToYYYYMMDD(currentDateState.dateStart),
      endDate: formatDateToYYYYMMDD(currentDateState.dateFinish),
      deliveryStartDate: formatDateToYYYYMMDD(currentDeliveryDateState.dateStart),
      deliveryEndDate: formatDateToYYYYMMDD(currentDeliveryDateState.dateFinish),
      isActive:
        currentIsActive.value !== null
          ? currentIsActive.value == "1"
            ? true
            : false
          : true, // Por defecto solo activos
    };

    // COMENTADO: Selector de tienda
    // if (currentStoreId.value) {
    //   filters.storeId = currentStoreId.value;
    // }
    if (currentClientId.value) {
      filters.clientId = currentClientId.value;
    }
    // COMENTADO: Selector de equipo
    // if (currentEquipmentId.value) {
    //   filters.equipmentId = currentEquipmentId.value;
    // }
    // COMENTADO: Selector de técnico
    // if (currentTechnicianId.value) {
    //   filters.technicianId = currentTechnicianId.value;
    // }

    onFiltersChange(filters);
  };

  const handleDateChange = (dates: string, type: string) => {
    const newDate = dates[0];
    const updatedState = { ...dateState, [type]: newDate };
    
    // Validar fechas al cambiar
    if (type === "dateStart" && updatedState.dateFinish && newDate && updatedState.dateFinish < newDate) {
      notificationService.error("La fecha de fin no puede ser antes de la fecha de inicio.");
      return; // No actualizar si la validación falla
    }
    
    if (type === "dateFinish" && updatedState.dateStart && newDate && newDate < updatedState.dateStart) {
      notificationService.error("La fecha de fin no puede ser antes de la fecha de inicio.");
      return; // No actualizar si la validación falla
    }
    
    setDateState(updatedState);
    
    // Guardar fechas en localStorage para persistirlas
    if (newDate) {
      // Convertir a Date (puede ser Date o string según el componente DatePickerField)
      const dateToSave = typeof newDate === 'string' ? new Date(newDate) : (newDate as Date);
      if (type === "dateStart") {
        localStorage.setItem('serviceSheetsByState_startDate', dateToSave.toISOString());
      } else if (type === "dateFinish") {
        localStorage.setItem('serviceSheetsByState_endDate', dateToSave.toISOString());
      }
    }
  };

  const handleDeliveryDateChange = (dates: string, type: string) => {
    const newDate = dates[0];
    const updatedState = { ...deliveryDateState, [type]: newDate };
    
    // Validar fechas al cambiar
    if (type === "dateStart" && updatedState.dateFinish && newDate && updatedState.dateFinish < newDate) {
      notificationService.error("La fecha de fin de entrega no puede ser antes de la fecha de inicio.");
      return; // No actualizar si la validación falla
    }
    
    if (type === "dateFinish" && updatedState.dateStart && newDate && newDate < updatedState.dateStart) {
      notificationService.error("La fecha de fin de entrega no puede ser antes de la fecha de inicio.");
      return; // No actualizar si la validación falla
    }
    
    setDeliveryDateState(updatedState);
  };

  const clearAllFilters = () => {
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    setDateState({ dateStart: firstDay, dateFinish: lastDay });
    setDeliveryDateState({ dateStart: null, dateFinish: null });
    
    // Guardar fechas en localStorage
    localStorage.setItem('serviceSheetsByState_startDate', firstDay.toISOString());
    localStorage.setItem('serviceSheetsByState_endDate', lastDay.toISOString());
    
    setIsActive({ value: "1", name: "Activo" }); // Mantener activo por defecto
    setClientId({ value: null, name: "" });
    // setStoreId({ value: null, name: "" }); // COMENTADO: Selector de tienda
    // setEquipmentId({ value: null, name: "" }); // COMENTADO: Selector de equipo
    // setTechnicianId({ value: null, name: "" }); // COMENTADO: Selector de técnico
    // Aplicar filtros después de limpiar
    setTimeout(() => {
      applyFilters();
    }, 100);
  };

  const toggleAdvancedSearch = () => {
    setAdvancedSearchVisible(!isAdvancedSearchVisible);
  };

  // Memorizar las opciones de los filtros para evitar re-renders innecesarios
  const clientOptions = useMemo(() => {
    return clientsData?.data?.map((item: any) => ({
      value: item.id,
      name: `${item.name || ""} ${item.lastnames || ""}`.trim() || `ID: ${item.id}`,
    })) || [];
  }, [clientsData?.data]);

  // COMENTADO: Opciones de tienda
  // const storeOptions = useMemo(() => {
  //   return storesList?.map((item: any) => ({
  //     value: item.prefix_id,
  //     name: item.name || `ID: ${item.id}`,
  //   })) || [];
  // }, [storesList]);

  // COMENTADO: Opciones de equipo
  // const equipmentOptions = useMemo(() => {
  //   return equipmentData?.data?.map((item: any) => ({
  //     value: item.id,
  //     name: item.serial_code || `ID: ${item.id}`,
  //   })) || [];
  // }, [equipmentData?.data]);

  // COMENTADO: Opciones de técnico
  // const technicianOptions = useMemo(() => {
  //   return techniciansData?.data?.map((item: any) => ({
  //     value: item.id,
  //     name: `${item.name || ""} ${item.lastnames || ""}`.trim() || `ID: ${item.id}`,
  //   })) || [];
  // }, [techniciansData?.data]);

  return (
    <div className="card mb-5 mb-xl-10">
      <div className="card-header border-0">
        <div className="card-title m-0">
          <h3 className="fw-bold m-0">Filtros de Búsqueda</h3>
        </div>
        <div className="card-toolbar">
          <button
            className="btn btn-sm btn-light"
            onClick={toggleAdvancedSearch}
          >
            {isAdvancedSearchVisible ? (
              <>
                <KTIcon iconName="up" className="fs-2" />
                Ocultar filtros
              </>
            ) : (
              <>
                <KTIcon iconName="down" className="fs-2" />
                Mostrar filtros
              </>
            )}
          </button>
        </div>
      </div>
      <div
        className={`card-body ${isAdvancedSearchVisible ? "" : "d-none"}`}
      >
        <div className="row g-4">
          <div className="separator separator-dashed mt-2 mb-6"></div>

          {/* Filtro de estado de activo o inactivo */}
          <AutoCompleteInput
            options={
              generalUseCases.getActiveStatusListUseCase().map((item: any) => ({
                value: item.value,
                name: item.name,
              })) || []
            }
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

          {/* COMENTADO: Filtro de Tienda */}
          {/* <AutoCompleteInput
            options={storeOptions}
            label="Tienda"
            value={storeId}
            onChange={setStoreId}
          /> */}

          {/* Filtro de Cliente */}
          <AutoCompleteInput
            options={clientOptions}
            label="Cliente"
            value={clientId}
            onChange={(selected) => {
              setClientId(selected);
              // COMENTADO: Limpiar equipo cuando se cambia el cliente
              // setEquipmentId({ value: null, name: "" });
            }}
          />

          {/* COMENTADO: Filtro de Equipo/Vehículo */}
          {/* <AutoCompleteInput
            options={equipmentOptions}
            label="Equipo/Vehículo"
            value={equipmentId}
            onChange={setEquipmentId}
            disabled={!clientId.value}
          /> */}

          {/* COMENTADO: Filtro de Técnico */}
          {/* <AutoCompleteInput
            options={technicianOptions}
            label="Técnico"
            value={technicianId}
            onChange={setTechnicianId}
          /> */}

          {/* Botones */}
                    <div className="d-flex justify-content-end align-items-center my-4 gap-4">
                      <button className="btn btn-light" onClick={clearAllFilters}>
                        Limpiar filtros
                      </button>
                      <button className="btn btn-primary" onClick={applyFilters}>
                        <KTIcon iconName="magnifier" className="fs-2" />
                        Buscar
                      </button>
                    </div>

          <div className="separator separator-dashed mt-2 mb-6"></div>
        </div>
      </div>
    </div>
  );
};

