import { FC, useEffect, useState, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getListByState } from "../../../../../application/useCases/admin/ServiceSheet/getListByState";
import { IListByStateResponse, IServiceSheetByStateItem, IListByStateFilters, ServiceSheetProcessStatus } from "../../../../../domain/models/admin/ServiceSheet/ModuleModel";
import { KTIcon } from "../../../../../_metronic/helpers";
import { getSelectedStoreId } from "../../../../../app/components/StoreSelector";
import { format, subHours } from "date-fns";
import { ServiceSheetsByStateFilters } from "./ServiceSheetsByStateFilters";
import { useAuth } from "../../../../../presentation/context/auth/AuthContext";
import { update } from "../../../../../application/useCases/admin/ServiceSheet/update";
import { useAlertContext } from "../../../../hooks/shared/useAlertContext";
import { jwtDecode } from "jwt-decode";
import { Button } from "react-bootstrap";
import { getUser as getUserFromStorage } from "../../../../../infraestructure/services/auth/AuthStorageService";
import { PDFPreviewModal } from "../list/table/columns/PDFPreviewModal";
import { MarkAsObservedModal } from "./MarkAsObservedModal";
import { ViewObservationsModal } from "./ViewObservationsModal";

interface ServiceSheetsByStateProps {
  storeId?: number | string | null;
}

const STATE_CONFIG: Record<string, { label: string; color: string; icon: string }> = {
  COTIZANDO: { label: "Cotizando", color: "info", icon: "file-added" },
  ENVIADA: { label: "Enviada", color: "primary", icon: "paper-plane" },
  NEGOCIACIÓN: { label: "Negociación", color: "warning", icon: "message-text-2" },
  APROBADA: { label: "Aprobada", color: "success", icon: "check-circle" },
  PAGO_ADELANTO: { label: "Pago Adelanto", color: "success", icon: "wallet" },
  PRODUCCIÓN: { label: "Producción", color: "warning", icon: "setting-2" },
  LISTO_ENTREGA: { label: "Listo Entrega", color: "primary", icon: "truck" },
  CERRADA: { label: "Cerrada", color: "success", icon: "check" },
  RECHAZADA: { label: "Rechazada", color: "danger", icon: "cross-circle" },
};

const STATE_ORDER = ["COTIZANDO", "ENVIADA", "NEGOCIACIÓN", "APROBADA", "PAGO_ADELANTO", "PRODUCCIÓN", "LISTO_ENTREGA", "CERRADA", "RECHAZADA"];

// Función para normalizar el ID del estado (reemplazar espacios por guiones)
const normalizeStateId = (stateKey: string): string => {
  return stateKey.replace(/\s+/g, "-").toLowerCase();
};

export const ServiceSheetsByState: FC<ServiceSheetsByStateProps> = ({ storeId }) => {
  const { currentUser, auth } = useAuth();
  const queryClient = useQueryClient();
  const { notificationService } = useAlertContext();
  const [selectedStoreId, setSelectedStoreId] = useState<number | null>(null);
  const [allExpanded, setAllExpanded] = useState<boolean>(false);
  const [assigningTechnician, setAssigningTechnician] = useState<number | null>(null);
  const [updatingToInProcess, setUpdatingToInProcess] = useState<number | null>(null);
  const [updatingToObserved, setUpdatingToObserved] = useState<number | null>(null);
  const [updatingToPickup, setUpdatingToPickup] = useState<number | null>(null);
  const [updatingToFinished, setUpdatingToFinished] = useState<number | null>(null);
  const [showPDFModal, setShowPDFModal] = useState<boolean>(false);
  const [selectedSheet, setSelectedSheet] = useState<IServiceSheetByStateItem | null>(null);
  const [showObservedModal, setShowObservedModal] = useState<boolean>(false);
  const [selectedSheetForObserved, setSelectedSheetForObserved] = useState<IServiceSheetByStateItem | null>(null);
  const [showViewObservationsModal, setShowViewObservationsModal] = useState<boolean>(false);
  const [selectedSheetForViewObservations, setSelectedSheetForViewObservations] = useState<IServiceSheetByStateItem | null>(null);

  // Ref para rastrear si ya se inicializó el storeId desde localStorage
  const hasInitializedStoreIdRef = useRef(false);
  
  const [filters, setFilters] = useState<IListByStateFilters>({
    // No inicializar con fechas, esperar a que el usuario presione buscar
    isActive: true, // Por defecto solo activos
  });

  // DEBUG: Verificar filtros
  useEffect(() => {
    console.log("🔍 Filtros actuales:", filters);
    console.log("🔍 Query habilitado?:", !!(filters.startDate && filters.endDate));
  }, [filters]);

  // Función para obtener el rol del usuario desde el JWT o desde el objeto UserModel
  const getUserRole = (): number | null => {
    // Primero intentar obtener desde currentUser.roleId (guardado en localStorage)
    if (currentUser?.roleId !== undefined && currentUser.roleId !== null) {
      return currentUser.roleId;
    }
    
    // Si no está en currentUser, intentar desde kt-user-react-v (localStorage)
    try {
      const userFromStorage = getUserFromStorage();
      if (userFromStorage?.roleId !== undefined && userFromStorage.roleId !== null) {
        return userFromStorage.roleId;
      }
    } catch (error) {
      console.error("Error al obtener usuario desde localStorage:", error);
    }
    
    // Función auxiliar para decodificar JWT y extraer el rol
    const extractRoleFromJwt = (jwt: string): number | null => {
      try {
        const decoded: any = jwtDecode(jwt);
        
        // Buscar en _roles (array) - formato del token actual
        if (decoded._roles && Array.isArray(decoded._roles) && decoded._roles.length > 0) {
          return decoded._roles[0];
        }
        
        // Buscar en otros campos posibles del JWT
        const roleFromJwt = decoded.roleId || decoded.role_id || decoded.RoleId || decoded.roleIds;
        if (roleFromJwt) {
          // Si es un array, tomar el primer elemento
          if (Array.isArray(roleFromJwt) && roleFromJwt.length > 0) {
            return roleFromJwt[0];
          }
          return typeof roleFromJwt === 'number' ? roleFromJwt : parseInt(roleFromJwt);
        }
      } catch (error) {
        console.error("Error al decodificar JWT:", error);
      }
      return null;
    };

    // Si no se encuentra en el objeto UserModel, intentar desde auth.Jwt
    if (auth?.Jwt) {
      const role = extractRoleFromJwt(auth.Jwt);
      if (role !== null) return role;
    }
    
    // Si no se encuentra, intentar desde currentUser.Auth.Jwt
    if (currentUser?.Auth?.Jwt) {
      const role = extractRoleFromJwt(currentUser.Auth.Jwt);
      if (role !== null) return role;
    }
    
    // Como último recurso, intentar obtener desde kt-user-react-v (localStorage) JWT
    try {
      const userFromStorage = getUserFromStorage();
      if (userFromStorage?.Auth?.Jwt) {
        const role = extractRoleFromJwt(userFromStorage.Auth.Jwt);
        if (role !== null) return role;
      }
    } catch (error) {
      console.error("Error al obtener usuario desde localStorage:", error);
    }
    
    return null;
  };

  // Verificar si el usuario tiene rol 4 (técnico)
  const isTechnician = getUserRole() === 4;

  // Función para obtener el siguiente estado basado en el orden
  const getNextState = (currentState: string): string | null => {
    // Estados terminales que no tienen siguiente estado
    const terminalStates = ["CERRADA", "RECHAZADA"];
    if (terminalStates.includes(currentState)) {
      return null;
    }
    
    const currentIndex = STATE_ORDER.indexOf(currentState);
    if (currentIndex === -1 || currentIndex === STATE_ORDER.length - 1) {
      return null; // No hay siguiente estado
    }
    
    return STATE_ORDER[currentIndex + 1];
  };

  // Función para mapear el nombre del estado al valor del enum
  const mapStateToEnum = (stateName: string): ServiceSheetProcessStatus => {
    const stateMap: Record<string, ServiceSheetProcessStatus> = {
      "COTIZANDO": ServiceSheetProcessStatus.COTIZANDO,
      "ENVIADA": ServiceSheetProcessStatus.ENVIADA,
      "NEGOCIACIÓN": ServiceSheetProcessStatus.NEGOCIACION,
      "APROBADA": ServiceSheetProcessStatus.APROBADA,
      "PAGO_ADELANTO": ServiceSheetProcessStatus.PAGO_ADELANTO,
      "PRODUCCIÓN": ServiceSheetProcessStatus.PRODUCCION,
      "LISTO_ENTREGA": ServiceSheetProcessStatus.LISTO_ENTREGA,
      "CERRADA": ServiceSheetProcessStatus.CERRADA,
      "RECHAZADA": ServiceSheetProcessStatus.RECHAZADA,
    };
    return stateMap[stateName] || ServiceSheetProcessStatus.COTIZANDO;
  };

  // Estado para rastrear qué hoja se está actualizando
  const [updatingToNextState, setUpdatingToNextState] = useState<number | null>(null);
  const [updatingToRejected, setUpdatingToRejected] = useState<number | null>(null);

  // Función genérica para pasar al siguiente estado
  const handleMoveToNextState = async (sheetId: number, currentState: string) => {
    const nextState = getNextState(currentState);
    if (!nextState) {
      notificationService.error("No hay un siguiente estado disponible");
      return;
    }

    setUpdatingToNextState(sheetId);
    try {
      await update({
        payload: {
          id: sheetId,
          status_process: mapStateToEnum(nextState),
        },
      });

      // Invalidar la query para recargar los datos
      queryClient.invalidateQueries({ queryKey: ["service-sheets-by-state", filters] });
      
      const nextStateLabel = STATE_CONFIG[nextState]?.label || nextState;
      notificationService.success(`Hoja de servicio actualizada a '${nextStateLabel}'`);
    } catch (error: any) {
      console.error("Error al actualizar estado:", error);
      notificationService.error(
        error?.response?.data?.message || "Error al actualizar el estado de la hoja de servicio"
      );
    } finally {
      setUpdatingToNextState(null);
    }
  };

  // Función para pasar a RECHAZADA
  const handleMoveToRejected = async (sheetId: number) => {
    setUpdatingToRejected(sheetId);
    try {
      await update({
        payload: {
          id: sheetId,
          status_process: ServiceSheetProcessStatus.RECHAZADA,
        },
      });

      // Invalidar la query para recargar los datos
      queryClient.invalidateQueries({ queryKey: ["service-sheets-by-state", filters] });
      
      notificationService.success("Hoja de servicio actualizada a 'Rechazada'");
    } catch (error: any) {
      console.error("Error al actualizar estado a RECHAZADA:", error);
      notificationService.error(
        error?.response?.data?.message || "Error al actualizar el estado de la hoja de servicio"
      );
    } finally {
      setUpdatingToRejected(null);
    }
  };

  // Función para obtener el color del botón según el estado
  const getButtonVariant = (stateKey: string): string => {
    const colorMap: Record<string, string> = {
      "COTIZANDO": "info",
      "ENVIADA": "primary",
      "NEGOCIACIÓN": "warning",
      "APROBADA": "success",
      "PAGO_ADELANTO": "success",
      "PRODUCCIÓN": "warning",
      "LISTO_ENTREGA": "primary",
      "CERRADA": "success",
      "RECHAZADA": "danger",
    };
    return colorMap[stateKey] || "primary";
  };

  // Función para pasar de ASIGNADO a EN PROCESO
  const handleMoveToInProcess = async (sheetId: number) => {
    setUpdatingToInProcess(sheetId);
    try {
      await update({
        payload: {
          id: sheetId,
          status_process: ServiceSheetProcessStatus.EN_PROCESO,
        },
      });

      // Invalidar la query para recargar los datos
      queryClient.invalidateQueries({ queryKey: ["service-sheets-by-state", filters] });

      notificationService.success("Hoja de servicio actualizada a 'En Proceso'");
    } catch (error: any) {
      console.error("Error al actualizar estado a EN PROCESO:", error);
      notificationService.error(
        error?.response?.data?.message || "Error al actualizar el estado de la hoja de servicio"
      );
    } finally {
      setUpdatingToInProcess(null);
    }
  };

  // Función para abrir el modal de observación
  const handleOpenObservedModal = (sheet: IServiceSheetByStateItem) => {
    setSelectedSheetForObserved(sheet);
    setShowObservedModal(true);
  };

  // Función para manejar el éxito después de marcar como observada
  const handleObservedSuccess = async () => {
    // Recargar la lista
    await queryClient.invalidateQueries({ queryKey: ["service-sheets-by-state", filters] });
    await refetch();
    setShowObservedModal(false);
    setSelectedSheetForObserved(null);
  };

  // Función para cambiar a estado POR RECOGER
  const handleMoveToPickup = async (sheetId: number) => {
    setUpdatingToPickup(sheetId);
    try {
      await update({
        payload: {
          id: sheetId,
          status_process: ServiceSheetProcessStatus.POR_RECOGER,
        },
      });

      queryClient.invalidateQueries({ queryKey: ["service-sheets-by-state", filters] });
      notificationService.success("Hoja de servicio actualizada a 'Por Recoger'");
    } catch (error: any) {
      console.error("Error al actualizar estado a POR RECOGER:", error);
      notificationService.error(
        error?.response?.data?.message || "Error al actualizar el estado de la hoja de servicio"
      );
    } finally {
      setUpdatingToPickup(null);
    }
  };

  // Función para cambiar a estado FINALIZADO
  const handleMoveToFinished = async (sheetId: number) => {
    setUpdatingToFinished(sheetId);
    try {
      await update({
        payload: {
          id: sheetId,
          status_process: ServiceSheetProcessStatus.FINALIZADO,
        },
      });

      queryClient.invalidateQueries({ queryKey: ["service-sheets-by-state", filters] });
      notificationService.success("Hoja de servicio actualizada a 'Finalizado'");
    } catch (error: any) {
      console.error("Error al actualizar estado a FINALIZADO:", error);
      notificationService.error(
        error?.response?.data?.message || "Error al actualizar el estado de la hoja de servicio"
      );
    } finally {
      setUpdatingToFinished(null);
    }
  };

  // Función para asignarse como técnico
  const handleAssignAsTechnician = async (sheetId: number) => {
    if (!currentUser?.UserId) {
      notificationService.error("No se puede asignar. Usuario no identificado.");
      return;
    }

    setAssigningTechnician(sheetId);
    try {
      await update({
        payload: {
          id: sheetId,
          technician_id: currentUser.UserId,
        },
      });

      // Invalidar la query para recargar los datos
      queryClient.invalidateQueries({ queryKey: ["service-sheets-by-state", filters] });
      
      notificationService.success("Te has asignado como técnico a esta hoja de servicio");
    } catch (error: any) {
      console.error("Error al asignar técnico:", error);
      notificationService.error(
        error?.response?.data?.message || "Error al asignarse como técnico"
      );
    } finally {
      setAssigningTechnician(null);
    }
  };

  // Obtener la tienda seleccionada del localStorage y escuchar cambios
  useEffect(() => {
    const checkStoreId = () => {
      const savedStoreId = getSelectedStoreId();
      if (savedStoreId) {
        setSelectedStoreId(Number(savedStoreId));
      } else if (storeId) {
        setSelectedStoreId(Number(storeId));
      } else {
        setSelectedStoreId(null);
      }
    };

    // Verificar inmediatamente
    checkStoreId();

    // Escuchar cambios en localStorage
    const handleStorageChange = () => {
      checkStoreId();
    };

    // Escuchar eventos de storage (cuando cambia en otra pestaña)
    window.addEventListener("storage", handleStorageChange);

    // Verificar periódicamente (por si cambia en la misma pestaña)
    const interval = setInterval(checkStoreId, 1000);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, [storeId]);

  // Actualizar filtros cuando cambie la tienda seleccionada SOLO UNA VEZ al inicio
  // Esto evita sobrescribir la selección del usuario en los filtros
  useEffect(() => {
    // Solo establecer el storeId inicialmente si no se ha hecho antes
    if (!hasInitializedStoreIdRef.current && selectedStoreId) {
      setFilters((prev) => {
        // Solo establecer si no hay un storeId ya establecido
        if (prev.storeId === undefined) {
          hasInitializedStoreIdRef.current = true;
          return {
            ...prev,
            storeId: selectedStoreId,
          };
        }
        return prev;
      });
    }
  }, [selectedStoreId]);

  // Query para obtener las hojas de servicio por estado
  const { data, isLoading, error, refetch } = useQuery<IListByStateResponse>({
    queryKey: ["service-sheets-by-state", filters],
    queryFn: () => getListByState(filters),
    enabled: !!(filters.startDate && filters.endDate), // Solo habilitar si hay fechas
    refetchOnWindowFocus: false,
  });

  // DEBUG: Verificar datos recibidos
  useEffect(() => {
    if (data) {
      console.log("📊 Datos recibidos en ServiceSheetsByState:", data);
      console.log("📊 Estado COTIZANDO:", data.COTIZANDO);
      console.log("📊 Tiene datos COTIZANDO:", data.COTIZANDO?.data?.length);
    }
  }, [data]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-PE", {
      style: "currency",
      currency: "PEN",
    }).format(amount);
  };

  const formatDate = (dateString: string | Date) => {
    try {
      if (!dateString) return "-";
      // Si ya está en formato dd/mm/yyyy, retornarlo directamente
      if (typeof dateString === "string" && /^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
        return dateString;
      }
      const adjustedDate = subHours(new Date(dateString), 5);
      return format(adjustedDate, "dd/MM/yyyy");
    } catch {
      return "-";
    }
  };

  // Función para expandir/colapsar todos los acordeones
  const toggleAllAccordions = () => {
    const newExpandedState = !allExpanded;
    setAllExpanded(newExpandedState);
    
    // Usar setTimeout para asegurar que el DOM esté actualizado
    setTimeout(() => {
      STATE_ORDER.forEach((stateKey, index) => {
        setTimeout(() => {
          const normalizedId = normalizeStateId(stateKey);
          const collapseElement = document.querySelector(`#collapse-${normalizedId}`) as HTMLElement;
          const button = document.querySelector(`[data-bs-target="#collapse-${normalizedId}"]`) as HTMLElement;
          
          if (collapseElement && button) {
            // Verificar el estado actual del collapse
            const isCurrentlyShown = collapseElement.classList.contains("show");
            
            // Solo hacer cambios si el estado actual no coincide con el deseado
            if (newExpandedState && !isCurrentlyShown) {
              // Expandir usando Bootstrap Collapse API
              try {
                const Bootstrap = (window as any).bootstrap;
                if (Bootstrap && Bootstrap.Collapse) {
                  let bsCollapse = Bootstrap.Collapse.getInstance(collapseElement);
                  if (!bsCollapse) {
                    bsCollapse = new Bootstrap.Collapse(collapseElement, { toggle: false });
                  }
                  bsCollapse.show();
                } else {
                  // Fallback: manipulación directa
                  collapseElement.classList.add("show");
                  button.classList.remove("collapsed");
                  button.setAttribute("aria-expanded", "true");
                }
              } catch (error) {
                // Fallback: manipulación directa
                collapseElement.classList.add("show");
                button.classList.remove("collapsed");
                button.setAttribute("aria-expanded", "true");
              }
            } else if (!newExpandedState && isCurrentlyShown) {
              // Colapsar usando Bootstrap Collapse API
              try {
                const Bootstrap = (window as any).bootstrap;
                if (Bootstrap && Bootstrap.Collapse) {
                  let bsCollapse = Bootstrap.Collapse.getInstance(collapseElement);
                  if (!bsCollapse) {
                    bsCollapse = new Bootstrap.Collapse(collapseElement, { toggle: false });
                  }
                  bsCollapse.hide();
                } else {
                  // Fallback: manipulación directa
                  collapseElement.classList.remove("show");
                  button.classList.add("collapsed");
                  button.setAttribute("aria-expanded", "false");
                }
              } catch (error) {
                // Fallback: manipulación directa
                collapseElement.classList.remove("show");
                button.classList.add("collapsed");
                button.setAttribute("aria-expanded", "false");
              }
            }
          }
        }, index * 30); // Delay progresivo más corto
      });
    }, 50);
  };

  return (
    <>
      {/* SIEMPRE renderizar los filtros - nunca se desmontan */}
      <ServiceSheetsByStateFilters 
        onFiltersChange={setFilters}
      />
      
      <div className="card">
        <div className="card-header border-0">
          <div className="card-title m-0">
            <h3 className="fw-bold m-0">Hojas de Servicio por Estado</h3>
          </div>
          <div className="card-toolbar d-flex align-items-center gap-3">
            {filters.startDate && filters.endDate && (
              <span className="text-muted fs-7">
                {format(new Date(filters.startDate), "dd MMM")} - {format(new Date(filters.endDate), "dd MMM yyyy")}
              </span>
            )}
            {data && (
              <button
                className="btn btn-sm btn-light-primary"
                onClick={toggleAllAccordions}
                type="button"
              >
                <KTIcon iconName={allExpanded ? "up" : "down"} className="fs-2" />
                {allExpanded ? "Cerrar Todo" : "Expandir Todo"}
              </button>
            )}
          </div>
        </div>
      <div className="card-body pt-0">
        {/* Mostrar loading solo en la parte de la lista */}
        {isLoading && (
          <div className="d-flex justify-content-center align-items-center py-10">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
          </div>
        )}

        {/* Mostrar error solo en la parte de la lista */}
        {error && !isLoading && (
          <div className="alert alert-danger">
            <KTIcon iconName="cross-circle" className="fs-2hx text-danger me-4" />
            <span>Error al cargar las hojas de servicio</span>
          </div>
        )}

        {/* Mostrar mensaje si no hay datos y no está cargando */}
        {!data && !isLoading && !error && (
          <div className="alert alert-info d-flex align-items-center">
            <KTIcon iconName="information-5" className="fs-2hx text-info me-4" />
            <span>Selecciona un rango de fechas para ver las hojas de servicio</span>
          </div>
        )}

        {/* Mostrar datos cuando están disponibles */}
        {data && !isLoading && (
          <div className="accordion accordion-icon-toggle" id="serviceSheetsAccordion">
            {STATE_ORDER
              // Filtrar estados: los técnicos (rol 4) no pueden ver "REGISTRADO"
              .filter((stateKey) => {
                if (isTechnician && stateKey === "REGISTRADO") {
                  return false;
                }
                return true;
              })
              .map((stateKey, index) => {
              // La nueva API devuelve los estados directamente en el objeto de respuesta
              const stateData = data[stateKey as keyof typeof data];
              const config = STATE_CONFIG[stateKey];
              // Validar que stateData existe y tiene la estructura correcta
              const hasItems = stateData && 
                              typeof stateData === 'object' && 
                              'data' in stateData && 
                              Array.isArray(stateData.data) && 
                              stateData.data.length > 0;
              const normalizedId = normalizeStateId(stateKey);

            return (
              <div key={stateKey} className="accordion-item mb-3 border rounded">
                <h2 className="accordion-header" id={`heading-${normalizedId}`}>
                  <button
                    className={`accordion-button ${index === 0 ? "" : "collapsed"} d-flex justify-content-between align-items-center`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#collapse-${normalizedId}`}
                    aria-expanded={index === 0 ? "true" : "false"}
                    aria-controls={`collapse-${normalizedId}`}
                  >
                    <div className="d-flex align-items-center">
                      <KTIcon iconName={config.icon} className={`fs-2 text-${config.color} me-3`} />
                      <span className="fw-bold fs-5">{config.label}</span>
                      <span className={`badge badge-${config.color} ms-3`}>
                        {stateData && typeof stateData === 'object' && 'data' in stateData && Array.isArray(stateData.data) 
                          ? stateData.data.length 
                          : 0} hoja(s)
                      </span>
                    </div>
                    <div className="ms-auto">
                      <span className="fw-bold text-gray-700 fs-4">
                        {(() => {
                          // SIEMPRE calcular el monto sumando los totales de las hojas
                          let montoValue = 0;
                          
                          if (stateData && typeof stateData === 'object' && 'data' in stateData && Array.isArray((stateData as any).data)) {
                            const sheets = (stateData as any).data;
                            montoValue = sheets.reduce((sum: number, sheet: any) => {
                              // Obtener el total de cada hoja
                              let sheetTotal = 0;
                              
                              if (sheet.total !== undefined && sheet.total !== null) {
                                if (typeof sheet.total === 'number') {
                                  sheetTotal = sheet.total;
                                } else if (typeof sheet.total === 'string') {
                                  sheetTotal = parseFloat(sheet.total) || 0;
                                }
                              }
                              
                              return sum + sheetTotal;
                            }, 0);
                          } else if (stateData && typeof stateData === 'object' && 'monto' in stateData) {
                            // Fallback: usar monto del backend solo si no hay data disponible
                            const monto = (stateData as any).monto;
                            if (typeof monto === 'number') {
                              montoValue = monto;
                            } else if (typeof monto === 'string') {
                              montoValue = parseFloat(monto) || 0;
                            }
                          }
                          
                          return formatCurrency(montoValue);
                        })()}
                      </span>
                    </div>
                  </button>
                </h2>
                <div
                  id={`collapse-${normalizedId}`}
                  className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                  aria-labelledby={`heading-${normalizedId}`}
                >
                  <div className="accordion-body">
                    {hasItems ? (
                      <div className="table-responsive">
                        <table className="table table-hover align-middle">
                          <thead>
                            <tr>
                              <th className="min-w-80px">N Hoja</th>
                              <th className="min-w-150px">Cliente</th>
                              <th className="min-w-100px">Vehículo</th>
                              <th className="min-w-100px">Tlf. Cliente</th>
                              <th className="min-w-100px">Fecha Registro</th>
                              <th className="min-w-100px">Fecha Entrega</th>
                              <th className="min-w-100px text-end">Total</th>
                              <th className="min-w-50px text-center">Estado</th>
                              {/* Mostrar columna de acción */}
                              <th className="min-w-150px text-center">Acción</th>
                            </tr>
                          </thead>
                          <tbody>
                            {stateData && 
                             typeof stateData === 'object' && 
                             'data' in stateData && 
                             Array.isArray(stateData.data) &&
                             stateData.data.map((sheet: IServiceSheetByStateItem) => (
                              <tr 
                                key={sheet.id}
                                style={{ cursor: "pointer" }}
                                onClick={() => {
                                  setSelectedSheet(sheet);
                                  setShowPDFModal(true);
                                }}
                              >
                                <td>
                                  <span className="fw-bold text-gray-800">
                                    {sheet.id}
                                  </span>
                                </td>
                                <td>
                                  <div className="d-flex flex-column">
                                    <span className="fw-bold text-gray-800">
                                      {sheet.client_full_name || `${sheet.client_name || ""} ${sheet.client_lastnames || ""}`.trim()}
                                    </span>
                                    {sheet.client_document_number && (
                                      <span className="text-muted fs-7">
                                        DNI: {sheet.client_document_number}
                                      </span>
                                    )}
                                  </div>
                                </td>
                                <td>
                                  <span className="text-gray-700">
                                    {sheet.vehicle_serial_code || `ID: ${sheet.vehicle_id}`}
                                  </span>
                                </td>
                                <td>
                                  <span className="text-gray-600">
                                    {sheet.client_phone || "-"}
                                  </span>
                                </td>
                                <td>
                                  <span className="text-gray-600">
                                    {formatDate(sheet.created_date as any)}
                                  </span>
                                </td>
                                <td>
                                  <span className="text-gray-600">
                                    {sheet.delivery_date ? formatDate(sheet.delivery_date as any) : "-"}
                                  </span>
                                </td>
                                <td className="text-end">
                                  <span className="fw-bold text-gray-800">
                                    {formatCurrency(
                                      sheet.total !== undefined && sheet.total !== null 
                                        ? (typeof sheet.total === 'number' 
                                            ? sheet.total 
                                            : (typeof sheet.total === 'string' 
                                                ? parseFloat(sheet.total) || 0 
                                                : 0))
                                        : 0
                                    )}
                                  </span>
                                </td>
                                <td className="text-center">
                                  <span className={`badge badge-${config.color}`}>
                                    {config.label}
                                  </span>
                                </td>
                                {/* Mostrar botones de acción según el estado */}
                                <td className="text-center" onClick={(e) => e.stopPropagation()}>
                                  {/* Lógica específica para estados especiales (mantener para compatibilidad) */}
                                  {isTechnician && stateKey === "FIRMADO" ? (
                                      (!sheet.technician_id || sheet.technician_id !== currentUser?.UserId) ? (
                                        <Button
                                          variant="primary"
                                          size="sm"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleAssignAsTechnician(sheet.id);
                                          }}
                                          disabled={assigningTechnician === sheet.id}
                                          className="d-flex align-items-center gap-1 mx-auto"
                                          style={{
                                            fontSize: "0.75rem",
                                            padding: "0.25rem 0.75rem",
                                          }}
                                        >
                                          {assigningTechnician === sheet.id ? (
                                            <>
                                              <span
                                                className="spinner-border spinner-border-sm"
                                                role="status"
                                                aria-hidden="true"
                                              ></span>
                                              <span>Asignando...</span>
                                            </>
                                          ) : (
                                            <>
                                              <KTIcon iconName="user" className="fs-6" />
                                              <span>Asignarme</span>
                                            </>
                                          )}
                                        </Button>
                                      ) : (
                                        <span className="badge badge-success">
                                          <KTIcon iconName="check" className="fs-6 me-1" />
                                          Asignado
                                        </span>
                                      )
                                    ) : isTechnician && stateKey === "ASIGNADO" ? (
                                      <Button
                                        variant="warning"
                                        size="sm"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleMoveToInProcess(sheet.id);
                                        }}
                                        disabled={updatingToInProcess === sheet.id}
                                        className="d-flex align-items-center gap-1 mx-auto"
                                        style={{
                                          fontSize: "0.75rem",
                                          padding: "0.25rem 0.75rem",
                                        }}
                                      >
                                        {updatingToInProcess === sheet.id ? (
                                          <>
                                            <span
                                              className="spinner-border spinner-border-sm"
                                              role="status"
                                              aria-hidden="true"
                                            ></span>
                                            <span>Actualizando...</span>
                                          </>
                                        ) : (
                                          <>
                                            <KTIcon iconName="setting-2" className="fs-6" />
                                            <span>En Proceso</span>
                                          </>
                                        )}
                                      </Button>
                                    ) : isTechnician && stateKey === "EN PROCESO" ? (
                                      <div className="d-flex gap-1 justify-content-center">
                                        <Button
                                          variant="danger"
                                          size="sm"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleOpenObservedModal(sheet);
                                          }}
                                          disabled={updatingToObserved === sheet.id}
                                          className="d-flex align-items-center gap-1"
                                          style={{
                                            fontSize: "0.75rem",
                                            padding: "0.25rem 0.5rem",
                                          }}
                                        >
                                          <KTIcon iconName="information-5" className="fs-6" />
                                          <span>Observado</span>
                                        </Button>
                                        <Button
                                          variant="primary"
                                          size="sm"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleMoveToPickup(sheet.id);
                                          }}
                                          disabled={updatingToPickup === sheet.id}
                                          className="d-flex align-items-center gap-1"
                                          style={{
                                            fontSize: "0.75rem",
                                            padding: "0.25rem 0.5rem",
                                          }}
                                        >
                                          {updatingToPickup === sheet.id ? (
                                            <span
                                              className="spinner-border spinner-border-sm"
                                              role="status"
                                              aria-hidden="true"
                                            ></span>
                                          ) : (
                                            <>
                                              <KTIcon iconName="truck" className="fs-6" />
                                              <span>Por Recoger</span>
                                            </>
                                          )}
                                        </Button>
                                      </div>
                                    ) : stateKey === "OBSERVADO" ? (
                                      <div className="d-flex gap-1 justify-content-center">
                                        <Button
                                          variant="info"
                                          size="sm"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedSheetForViewObservations(sheet);
                                            setShowViewObservationsModal(true);
                                          }}
                                          className="d-flex align-items-center gap-1"
                                          style={{
                                            fontSize: "0.75rem",
                                            padding: "0.25rem 0.5rem",
                                          }}
                                        >
                                          <KTIcon iconName="eye" className="fs-6" />
                                          <span>Ver Observaciones</span>
                                        </Button>
                                        {isTechnician && (
                                          <Button
                                            variant="primary"
                                            size="sm"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleMoveToPickup(sheet.id);
                                            }}
                                            disabled={updatingToPickup === sheet.id}
                                            className="d-flex align-items-center gap-1"
                                            style={{
                                              fontSize: "0.75rem",
                                              padding: "0.25rem 0.5rem",
                                            }}
                                          >
                                            {updatingToPickup === sheet.id ? (
                                              <>
                                                <span
                                                  className="spinner-border spinner-border-sm"
                                                  role="status"
                                                  aria-hidden="true"
                                                ></span>
                                                <span>Actualizando...</span>
                                              </>
                                            ) : (
                                              <>
                                                <KTIcon iconName="truck" className="fs-6" />
                                                <span>Por Recoger</span>
                                              </>
                                            )}
                                          </Button>
                                        )}
                                      </div>
                                    ) : isTechnician && stateKey === "POR RECOGER" ? (
                                      <Button
                                        variant="success"
                                        size="sm"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleMoveToFinished(sheet.id);
                                        }}
                                        disabled={updatingToFinished === sheet.id}
                                        className="d-flex align-items-center gap-1 mx-auto"
                                        style={{
                                          fontSize: "0.75rem",
                                          padding: "0.25rem 0.75rem",
                                        }}
                                      >
                                        {updatingToFinished === sheet.id ? (
                                          <>
                                            <span
                                              className="spinner-border spinner-border-sm"
                                              role="status"
                                              aria-hidden="true"
                                            ></span>
                                            <span>Actualizando...</span>
                                          </>
                                        ) : (
                                          <>
                                            <KTIcon iconName="check" className="fs-6" />
                                            <span>Finalizar</span>
                                          </>
                                        )}
                                      </Button>
                                    ) : stateKey === "NEGOCIACIÓN" ? (
                                      // En NEGOCIACIÓN mostrar dos botones: Aprobada y Rechazada
                                      <div className="d-flex gap-1 justify-content-center">
                                        <Button
                                          variant={getButtonVariant("APROBADA")}
                                          size="sm"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleMoveToNextState(sheet.id, stateKey);
                                          }}
                                          disabled={updatingToNextState === sheet.id}
                                          className="d-flex align-items-center gap-1"
                                          style={{
                                            fontSize: "0.75rem",
                                            padding: "0.25rem 0.75rem",
                                          }}
                                        >
                                          {updatingToNextState === sheet.id ? (
                                            <>
                                              <span
                                                className="spinner-border spinner-border-sm"
                                                role="status"
                                                aria-hidden="true"
                                              ></span>
                                              <span>Actualizando...</span>
                                            </>
                                          ) : (
                                            <>
                                              <KTIcon iconName="check-circle" className="fs-6" />
                                              <span>A Aprobada</span>
                                            </>
                                          )}
                                        </Button>
                                        <Button
                                          variant="danger"
                                          size="sm"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleMoveToRejected(sheet.id);
                                          }}
                                          disabled={updatingToRejected === sheet.id}
                                          className="d-flex align-items-center gap-1"
                                          style={{
                                            fontSize: "0.75rem",
                                            padding: "0.25rem 0.75rem",
                                          }}
                                        >
                                          {updatingToRejected === sheet.id ? (
                                            <>
                                              <span
                                                className="spinner-border spinner-border-sm"
                                                role="status"
                                                aria-hidden="true"
                                              ></span>
                                              <span>Actualizando...</span>
                                            </>
                                          ) : (
                                            <>
                                              <KTIcon iconName="cross-circle" className="fs-6" />
                                              <span>Rechazada</span>
                                            </>
                                          )}
                                        </Button>
                                      </div>
                                    ) : (() => {
                                      // Botón genérico para pasar al siguiente estado
                                      const nextState = getNextState(stateKey);
                                      const nextStateConfig = nextState ? STATE_CONFIG[nextState] : null;
                                      
                                      if (nextState && nextStateConfig) {
                                        return (
                                          <Button
                                            variant={getButtonVariant(nextState)}
                                            size="sm"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleMoveToNextState(sheet.id, stateKey);
                                            }}
                                            disabled={updatingToNextState === sheet.id}
                                            className="d-flex align-items-center gap-1 mx-auto"
                                            style={{
                                              fontSize: "0.75rem",
                                              padding: "0.25rem 0.75rem",
                                            }}
                                          >
                                            {updatingToNextState === sheet.id ? (
                                              <>
                                                <span
                                                  className="spinner-border spinner-border-sm"
                                                  role="status"
                                                  aria-hidden="true"
                                                ></span>
                                                <span>Actualizando...</span>
                                              </>
                                            ) : (
                                              <>
                                                <KTIcon iconName="arrow-right" className="fs-6" />
                                                <span>A {nextStateConfig.label}</span>
                                              </>
                                            )}
                                          </Button>
                                        );
                                      }
                                      
                                      return <span className="text-muted">-</span>;
                                    })()}
                                  </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="text-center py-10">
                        <KTIcon iconName="file" className="fs-3x text-gray-400 mb-3" />
                        <p className="text-muted">No hay hojas de servicio en este estado</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        )}
      </div>
    </div>
    
    {/* Modal de PDF */}
    {selectedSheet && (
      <PDFPreviewModal
        show={showPDFModal}
        onClose={() => {
          setShowPDFModal(false);
          setSelectedSheet(null);
        }}
        serviceSheetId={selectedSheet.id}
        clientName={selectedSheet.client_name}
        clientLastnames={selectedSheet.client_lastnames}
        clientDocumentNumber={selectedSheet.client_document_number}
        vehicleSerialCode={selectedSheet.vehicle_serial_code}
        urlFile={selectedSheet.url_file || null}
      />
    )}

    {/* Modal de Marcar como Observada */}
    {selectedSheetForObserved && (
      <MarkAsObservedModal
        show={showObservedModal}
        onClose={() => {
          setShowObservedModal(false);
          setSelectedSheetForObserved(null);
        }}
        serviceSheetId={selectedSheetForObserved.id}
        onSuccess={handleObservedSuccess}
      />
    )}

    {/* Modal de Ver Observaciones */}
    <ViewObservationsModal
      show={showViewObservationsModal}
      onClose={() => {
        setShowViewObservationsModal(false);
        setSelectedSheetForViewObservations(null);
      }}
      serviceSheet={selectedSheetForViewObservations}
    />
    </>
  );
};

