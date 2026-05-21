import { useState } from "react";
import { useFormik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  clientCreateInitValues,
} from "../../../../../../../domain/models/admin/ServiceSheet/ModuleModel";
import { managerErrors } from "../../../../../../../../utils/managerErrors";
import { create } from "../../../../../../../application/useCases/admin/ServiceSheet/create";
import { update } from "../../../../../../../application/useCases/admin/ServiceSheet/update";
import { useAlertContext } from "../../../../../../hooks/shared/useAlertContext";
import { serviceSheetCreateSchema } from "../../schema/serviceSheetCreateSchema";

interface SelectOption {
  value: number | string | null;
  name: string;
}

interface UseServiceSheetFormProps {
  formState: ICreateModuleRequest | IUpdateModuleRequest;
  client_id: SelectOption;
  isEdit: boolean;
  selectedServices: string[];
  selectedProducts: string[];
  entity?: any;
  servicesItems?: Array<{ id: number; amount: number }>;
  productsItems?: Array<{ id: number; amount: number }>;
  processedServicesData?: any[];
  processedProductsData?: any[];
  onSuccess?: () => void;
  onCancel?: () => void;
}

export const useServiceSheetForm = ({
  formState,
  client_id,
  isEdit,
  selectedServices,
  selectedProducts,
  entity,
  servicesItems = [],
  productsItems = [],
  processedServicesData = [],
  processedProductsData = [],
  onSuccess,
  onCancel,
}: UseServiceSheetFormProps) => {
  const [loading, setLoading] = useState(false);
  const { notificationService } = useAlertContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { id } = useParams<{ id: string }>();

  const formik = useFormik<
    | ICreateModuleRequest
    | (IUpdateModuleRequest & {
        multiple_services?: string[] | Array<{ id: number; amount: number }>;
        multiple_products?: string[] | Array<{ id: number; amount: number }>;
      })
  >({
    initialValues: {
      ...(formState ?? clientCreateInitValues),
      client_id:
        client_id.value && client_id.value !== 0
          ? Number(client_id.value)
          : formState?.client_id ?? 0,
      multiple_services: selectedServices,
      multiple_products: selectedProducts,
      // Asegurar que service_ids y product_ids estén en los valores iniciales
      service_ids: formState?.service_ids ?? null,
      product_ids: formState?.product_ids ?? null,
    },
    validationSchema: serviceSheetCreateSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      // CRÍTICO: Usar servicesItems y productsItems directamente (fuente de verdad)
      // Generar service_ids, product_ids, historical_prices y historical_product_prices
      
      // Procesar servicios
      const serviceIdsMap = new Map<number, number>();
      const servicePricesMap = new Map<number, number>();
      
      // Usar servicesItems si está disponible, sino usar values.multiple_services
      const servicesToProcess: Array<{ id: number; amount: number }> =
        servicesItems.length > 0
          ? servicesItems
          : Array.isArray(values.multiple_services) && values.multiple_services.length > 0
            ? (values.multiple_services as Array<string | { id: number; amount?: number }>).map(
                (item) => {
                  if (typeof item === "object" && item !== null && "id" in item) {
                    return { id: Number(item.id), amount: Number(item.amount || 1) };
                  }
                  return { id: Number(item), amount: 1 };
                }
              )
            : [];

      servicesToProcess.forEach((item: { id: number; amount: number }) => {
        const id = Number(item.id);
        const amount = Math.max(1, Math.floor(item.amount || 1));
        if (serviceIdsMap.has(id)) {
          serviceIdsMap.set(id, serviceIdsMap.get(id)! + amount);
        } else {
          serviceIdsMap.set(id, amount);
        }
        
        // Obtener precio del servicio
        const service = processedServicesData?.find((s: any) => s.id === id);
        if (service) {
          const price = Number(service.total_price || service.price || 0);
          servicePricesMap.set(id, price);
        }
      });
      
      // Generar CSV simple sin repetir IDs
      const serviceIdsArray: string[] = Array.from(serviceIdsMap.keys()).map(id => String(id));
      const finalServiceIds = serviceIdsArray.length > 0 ? serviceIdsArray.join(",") : null;
      
      // Generar historical_prices
      const historicalServices = Array.from(serviceIdsMap.entries()).map(([id, amount]) => ({
        service_id: id,
        amount: amount,
        price: servicePricesMap.get(id) || 0,
      }));
      const finalHistoricalPrices = historicalServices.length > 0 ? JSON.stringify(historicalServices) : null;
      
      // Procesar productos
      const productIdsMap = new Map<number, number>();
      const productPricesMap = new Map<number, number>();
      
      // Usar productsItems si está disponible, sino usar values.multiple_products
      const productsToProcess: Array<{ id: number; amount: number }> =
        productsItems.length > 0
          ? productsItems
          : Array.isArray(values.multiple_products) && values.multiple_products.length > 0
            ? (values.multiple_products as Array<string | { id: number; amount?: number }>).map(
                (item) => {
                  if (typeof item === "object" && item !== null && "id" in item) {
                    return { id: Number(item.id), amount: Number(item.amount || 1) };
                  }
                  return { id: Number(item), amount: 1 };
                }
              )
            : [];

      productsToProcess.forEach((item: { id: number; amount: number }) => {
        const id = Number(item.id);
        const amount = Math.max(1, Math.floor(item.amount || 1));
        if (productIdsMap.has(id)) {
          productIdsMap.set(id, productIdsMap.get(id)! + amount);
        } else {
          productIdsMap.set(id, amount);
        }
        
        // Obtener precio del producto
        const product = processedProductsData?.find((p: any) => p.id === id);
        if (product) {
          const price = Number(product.sale_price || product.price || 0);
          productPricesMap.set(id, price);
        }
      });
      
      // Generar CSV simple sin repetir IDs
      const productIdsArray: string[] = Array.from(productIdsMap.keys()).map(id => String(id));
      const finalProductIds = productIdsArray.length > 0 ? productIdsArray.join(",") : null;
      
      // Generar historical_product_prices
      const historicalProducts = Array.from(productIdsMap.entries()).map(([id, amount]) => ({
        product_id: id,
        amount: amount,
        price: productPricesMap.get(id) || 0,
      }));
      const finalHistoricalProductPrices = historicalProducts.length > 0 ? JSON.stringify(historicalProducts) : null;

      // Asegurar que usamos los valores más actualizados de formik y estado local
      const finalClientId =
        client_id.value && client_id.value !== 0
          ? Number(client_id.value)
          : values.client_id || 0;

      // Construir payload solo con campos que se envían al backend
      const payload = {
        client_id: finalClientId,
        store_id: values.store_id,
        delivery_date: values.delivery_date,
        // Campos opcionales
        service_ids: finalServiceIds || null,
        product_ids: finalProductIds || null,
        historical_prices: finalHistoricalPrices || (values as any).historical_prices || null,
        historical_product_prices: finalHistoricalProductPrices || (values as any).historical_product_prices || null,
        extra: values.extra || null,
        extra_amount: values.extra_amount || null,
        discount: values.discount || null,
        observations: values.observations || null,
        is_free_delivery: values.is_free_delivery || false,
        technician_id: values.technician_id || null,
        status_process: values.status_process || null,
        // Para update, incluir id
        ...(isEdit && { id: Number(id) }),
      } as ICreateModuleRequest | IUpdateModuleRequest;

      setLoading(true);
      try {
        if (isEdit) {
          // El adapter se aplica en el repositorio, pero aquí ya tenemos el payload limpio
          await update({ payload: payload as IUpdateModuleRequest });
          // Invalidar el caché de la query para forzar la recarga de datos
          queryClient.invalidateQueries({
            queryKey: ["service-sheet-details", id],
          });
          notificationService.success("Hoja de servicio actualizada con éxito");
        } else {
          // El adapter se aplica en el repositorio, pero aquí ya tenemos el payload limpio
          await create(payload as ICreateModuleRequest);
          notificationService.success("Hoja de servicio creada con éxito");
        }

        // Invalidar todas las queries relacionadas para recargar las listas
        queryClient.invalidateQueries({
          predicate: (query) => {
            const key = query.queryKey[0] as string;
            return (
              key === "service-sheet-list" ||
              key.startsWith("service_sheet-") ||
              key === "service-sheets-by-state"
            );
          },
        });

        // Si hay un callback de éxito, usarlo; de lo contrario, navegar
        if (onSuccess) {
          onSuccess();
        } else {
          navigate("/admin/hojas-servicio");
        }
      } catch (error: AxiosError | Error | unknown) {
        notificationService.error(managerErrors(error));
      } finally {
        setLoading(false);
      }
    },
  });

  const handleCancel = () => {
    formik.resetForm();
    // Si hay un callback de cancelación, usarlo; de lo contrario, navegar
    if (onCancel) {
      onCancel();
    } else {
      navigate("/admin/hojas-servicio");
    }
  };

  return {
    formik,
    loading,
    handleCancel,
  };
};
