import { useEffect, useRef } from "react";
import { FormikProps } from "formik";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
} from "../../../../../../../domain/models/admin/ServiceSheet/ModuleModel";

interface SelectOption {
  value: number | string | null;
  name: string;
}

interface UseServiceSheetSynchronizationProps {
  client_id: SelectOption;
  formik: FormikProps<
    | ICreateModuleRequest
    | (IUpdateModuleRequest & {
        multiple_services?: string[];
        multiple_products?: string[];
      })
  >;
  setClientId: (value: SelectOption) => void;
  selectedServices: string[];
  selectedProducts: string[];
  setSelectedServices: (value: string[]) => void;
  setSelectedProducts: (value: string[]) => void;
  isEdit: boolean;
  entityId?: number | null;
}

export const useServiceSheetSynchronization = ({
  client_id,
  formik,
  setClientId,
  selectedServices,
  selectedProducts,
  setSelectedServices,
  setSelectedProducts,
  entityId,
}: UseServiceSheetSynchronizationProps) => {

  // Sync formik with selected arrays (bidireccional)
  // Siempre sincronizar formik -> estado local para permitir cambios del usuario
  // El estado local se usa para calcular totales
  const hasInitializedServicesRef = useRef(false);
  const hasInitializedProductsRef = useRef(false);
  
  // Resetear flags cuando cambia la entidad
  useEffect(() => {
    if (entityId) {
      hasInitializedServicesRef.current = false;
      hasInitializedProductsRef.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entityId]);
  
  useEffect(() => {
    // Normalizar arrays: eliminar duplicados, valores vacíos y null
    const currentFormikServices = Array.isArray(formik.values.multiple_services) 
      ? [...new Set((formik.values.multiple_services as string[]).filter(v => v !== "" && v !== null && v !== undefined).map(v => String(v)))]
      : [];
    const currentSelectedServices = [...new Set(selectedServices.filter(v => v !== "" && v !== null && v !== undefined).map(v => String(v)))];
    
    const formikStr = JSON.stringify(currentFormikServices.sort());
    const selectedStr = JSON.stringify(currentSelectedServices.sort());
    
    // Si son diferentes, sincronizar
    if (formikStr !== selectedStr) {
      // En la primera carga (inicialización), si el estado local tiene valores y formik está vacío,
      // sincronizar estado local -> formik
      if (!hasInitializedServicesRef.current && currentSelectedServices.length > 0 && currentFormikServices.length === 0) {
        formik.setFieldValue("multiple_services", currentSelectedServices);
        hasInitializedServicesRef.current = true;
      }
      // Después de la inicialización, SIEMPRE sincronizar formik -> estado local
      // Esto permite que el usuario pueda seleccionar/deseleccionar libremente
      else {
        // Usar el array normalizado de formik (sin duplicados)
        setSelectedServices(currentFormikServices);
        if (!hasInitializedServicesRef.current) {
          hasInitializedServicesRef.current = true;
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values.multiple_services, selectedServices]);

  useEffect(() => {
    // Normalizar arrays: eliminar duplicados, valores vacíos y null
    const currentFormikProducts = Array.isArray(formik.values.multiple_products) 
      ? [...new Set((formik.values.multiple_products as string[]).filter(v => v !== "" && v !== null && v !== undefined).map(v => String(v)))]
      : [];
    const currentSelectedProducts = [...new Set(selectedProducts.filter(v => v !== "" && v !== null && v !== undefined).map(v => String(v)))];
    
    const formikStr = JSON.stringify(currentFormikProducts.sort());
    const selectedStr = JSON.stringify(currentSelectedProducts.sort());
    
    // Si son diferentes, sincronizar
    if (formikStr !== selectedStr) {
      // En la primera carga (inicialización), si el estado local tiene valores y formik está vacío,
      // sincronizar estado local -> formik
      if (!hasInitializedProductsRef.current && currentSelectedProducts.length > 0 && currentFormikProducts.length === 0) {
        formik.setFieldValue("multiple_products", currentSelectedProducts);
        hasInitializedProductsRef.current = true;
      }
      // Después de la inicialización, SIEMPRE sincronizar formik -> estado local
      // Esto permite que el usuario pueda seleccionar/deseleccionar libremente
      else {
        // Usar el array normalizado de formik (sin duplicados)
        setSelectedProducts(currentFormikProducts);
        if (!hasInitializedProductsRef.current) {
          hasInitializedProductsRef.current = true;
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values.multiple_products, selectedProducts]);

  // Sincronizar client_id desde estado local hacia formik (solo cuando cambia el estado local)
  useEffect(() => {
    // Sincronizar con formik
    if (
      client_id.value &&
      client_id.value !== 0 &&
      formik.values.client_id !== Number(client_id.value)
    ) {
      formik.setFieldValue("client_id", Number(client_id.value));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client_id.value]);


};

