import { useEffect, useRef } from "react";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  clientCreateInitValues,
} from "../../../../../../../domain/models/admin/ServiceSheet/ModuleModel";

interface UseServiceSheetInitializationProps {
  entity: any;
  isEdit: boolean;
  clientsData: any;
  setClientId: (value: { value: number | string; name: string }) => void;
  setSelectedServices: (value: string[]) => void;
  setSelectedProducts: (value: string[]) => void;
  setFormState: (value: ICreateModuleRequest | IUpdateModuleRequest) => void;
}

export const useServiceSheetInitialization = ({
  entity,
  isEdit,
  clientsData,
  setClientId,
  setSelectedServices,
  setSelectedProducts,
  setFormState,
}: UseServiceSheetInitializationProps) => {
  const hasInitializedRef = useRef(false);
  const initializedEntityIdRef = useRef<number | null>(null);

  // Resetear flags cuando cambia el ID de la entidad
  useEffect(() => {
    if (entity?.id) {
      if (initializedEntityIdRef.current !== entity.id) {
        // Si cambió el ID, resetear todo
        hasInitializedRef.current = false;
        initializedEntityIdRef.current = null;
        // Resetear estados también
        setClientId({ value: 0, name: "" });
        setSelectedServices([]);
        setSelectedProducts([]);
        setFormState(clientCreateInitValues);
      }
    } else {
      // Si no hay entidad, resetear flags
      hasInitializedRef.current = false;
      initializedEntityIdRef.current = null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entity?.id]);

  useEffect(() => {
    // Solo inicializar si hay entidad y no se ha inicializado antes
    if (!entity || !isEdit) {
      return;
    }

    // Si ya se inicializó esta entidad, no volver a inicializar
    if (
      hasInitializedRef.current &&
      initializedEntityIdRef.current === entity.id
    ) {
      return;
    }

    const serviceIds = entity?.service_ids
      ? entity.service_ids
          .split(",")
          .map((s: string) => s.trim())
          .filter((s: string) => s)
      : [];
    const productIds = entity?.product_ids
      ? entity.product_ids
          .split(",")
          .map((p: string) => p.trim())
          .filter((p: string) => p)
      : [];

    const client = clientsData?.data?.data?.find(
      (c: any) => c.id === entity?.client_id
    ) || clientsData?.data?.find(
      (c: any) => c.id === entity?.client_id
    );

    const clientName = client?.fullName 
      || (client?.name && client?.lastnames 
        ? `${client.name} ${client.lastnames}`.trim()
        : client?.name || "");

    setClientId({
      value: client?.id || entity?.client_id || 0,
      name: clientName || `Cliente ID: ${entity?.client_id}`,
    });

    // Establecer servicios y productos
    // Esto se sincronizará con formik a través de useServiceSheetSynchronization
    setSelectedServices(serviceIds);
    setSelectedProducts(productIds);

    // Convertir extra_amount de string a number si viene como string
    const extraAmount = entity?.extra_amount 
      ? (typeof entity.extra_amount === 'string' 
          ? parseFloat(entity.extra_amount) 
          : entity.extra_amount)
      : null;

    setFormState({
      id: entity?.id || 0,
      client_id: entity?.client_id || 0,
      store_id: entity?.store_id || 0,
      tenant_id: entity?.tenant_id,
      service_ids: entity?.service_ids || null,
      product_ids: entity?.product_ids || null,
      extra: entity?.extra ?? null,
      extra_amount: extraAmount,
      technician_id: entity?.technician_id ?? null,
      observations: entity?.observations ?? null,
      discount: entity?.discount ?? null,
      is_free_delivery: entity?.is_free_delivery ?? false,
      status_process: entity?.status_process ?? null,
      delivery_date: entity?.delivery_date || "",
    });

    // Marcar como inicializado
    hasInitializedRef.current = true;
    initializedEntityIdRef.current = entity.id;
  }, [
    entity?.id,
    entity?.client_id,
    entity?.service_ids,
    entity?.product_ids,
    isEdit,
    clientsData?.data,
    setClientId,
    setSelectedServices,
    setSelectedProducts,
    setFormState,
  ]);
};
