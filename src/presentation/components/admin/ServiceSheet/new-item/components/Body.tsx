import { FC, useState, useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
  clientCreateInitValues,
} from "../../../../../../domain/models/admin/ServiceSheet/ModuleModel";
import { InputField, SelectField, TextAreaField } from "../../../../shared";
import SelectMultipleWithQuantity from "../../../../shared/usePrimary/SelectMultipleWithQuantity";
import FormFooter from "../../../../shared/FormFooter";
import { AutoCompleteInput } from "../../../../shared/usePrimary/AutoCompleteInput";
import { DatePickerFieldText } from "../../../../shared/usePrimary/DatePickerFieldText";
import ModalComponent from "../../../../shared/Modal";
import { NewWrapper as NewWrapperClient } from "../../../client/new-item/GenericForm";
import { Checkbox } from "../../../../shared/Checkbox";
import { TotalSummary } from "./TotalSummary";
import {
  useServiceSheetQueries,
  useServiceSheetState,
  useServiceSheetModals,
  useServiceSheetInitialization,
  useServiceSheetForm,
  useServiceSheetTotalCalculation,
  useServiceSheetSynchronization,
  useServiceSheetRefetch,
} from "./hooks/index";
import { validateNumberKey } from "../../../../../../../utils/inputValidators";

interface Props {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export const Body: FC<Props> = ({ onSuccess, onCancel }) => {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);

  // Estados locales
  const [formState, setFormState] = useState<
    ICreateModuleRequest | IUpdateModuleRequest
  >(clientCreateInitValues);

  // CRÍTICO: Estado local para servicios y productos con cantidades (fuente de verdad)
  const [servicesItems, setServicesItems] = useState<Array<{ id: number; amount: number }>>([]);
  const [productsItems, setProductsItems] = useState<Array<{ id: number; amount: number }>>([]);

  // Hooks personalizados
  const state = useServiceSheetState();
  const {
    selectedServices,
    setSelectedServices,
    selectedProducts,
    setSelectedProducts,
    client_id,
    setClientId,
    getInitialStoreId,
  } = state;

  const modals = useServiceSheetModals();
  const {
    showModalClient,
    setShowModalClient,
  } = modals;

  // Queries - el hook usará entity?.client_id automáticamente cuando esté disponible
  // Usar client_id.value directamente para que se actualice cuando cambia
  const queries = useServiceSheetQueries({
    id,
    clientId: client_id.value || 0,
    entityClientId: undefined, // Se usará entity?.client_id dentro del hook
  });
  const {
    clientsData,
    servicesData,
    productsData,
    entity,
    refetchClients,
  } = queries;

  // Inicialización cuando es edición
  useServiceSheetInitialization({
    entity,
    isEdit,
    clientsData,
    setClientId,
    setSelectedServices,
    setSelectedProducts,
    setFormState,
  });

  // CRÍTICO: Convertir datos del backend a items con cantidad cuando se carga en modo edición
  // Usar historical_prices para obtener las cantidades reales
  useEffect(() => {
    if (isEdit && entity) {
      let itemsWithAmount: Array<{ id: number; amount: number }> = [];
      
      // Prioridad 1: Usar historical_prices si existen (tienen la cantidad real)
      if (entity.historical_prices) {
        try {
          let historicalPrices: any = entity.historical_prices;
          
          if (typeof historicalPrices === 'string') {
            try {
              historicalPrices = JSON.parse(historicalPrices);
            } catch (e1) {
              try {
                historicalPrices = JSON.parse(JSON.parse(historicalPrices));
              } catch (e2) {
                console.error('Error parsing historical_prices:', e2);
              }
            }
          }
          
          if (Array.isArray(historicalPrices)) {
            itemsWithAmount = historicalPrices
              .filter((item: any) => item.service_id !== undefined)
              .map((item: any) => ({
                id: Number(item.service_id),
                amount: Number(item.amount || 1),
              }))
              .filter((item: any) => !isNaN(item.id) && item.id > 0 && !isNaN(item.amount) && item.amount > 0);
          }
        } catch (e) {
          console.error('Error processing historical_prices:', e);
        itemsWithAmount = [];
        }
      }
      
      // Prioridad 2: Si no hay historical_prices, usar service_ids y contar ocurrencias
      if (itemsWithAmount.length === 0 && entity.service_ids) {
        const serviceIdsArray = entity.service_ids
          .split(",")
          .map((s: string) => s.trim())
          .filter((s: string) => s && /^\d+$/.test(s))
          .map((s: string) => Number(s));
        
        // Contar ocurrencias de cada ID
        const serviceIdsMap = new Map<number, number>();
        serviceIdsArray.forEach((id: number) => {
          serviceIdsMap.set(id, (serviceIdsMap.get(id) || 0) + 1);
        });
        
        // Convertir a array de items con cantidad
        itemsWithAmount = Array.from(serviceIdsMap.entries()).map(([id, amount]) => ({
          id,
          amount,
        }));
      }
      
      if (itemsWithAmount.length > 0) {
        setServicesItems(itemsWithAmount);
      } else if (isEdit && !entity?.service_ids) {
        setServicesItems([]);
      }
    }
  }, [isEdit, entity?.service_ids, entity?.historical_prices]);

  useEffect(() => {
    if (isEdit && entity) {
      let itemsWithAmount: Array<{ id: number; amount: number }> = [];
      
      // Prioridad 1: Usar historical_product_prices si existen (tienen la cantidad real)
      if (entity.historical_product_prices) {
        try {
          let historicalPrices: any = entity.historical_product_prices;
          
          if (typeof historicalPrices === 'string') {
            try {
              historicalPrices = JSON.parse(historicalPrices);
            } catch (e1) {
              try {
                historicalPrices = JSON.parse(JSON.parse(historicalPrices));
              } catch (e2) {
                console.error('Error parsing historical_product_prices:', e2);
              }
            }
          }
          
          if (Array.isArray(historicalPrices)) {
            itemsWithAmount = historicalPrices
              .filter((item: any) => item.product_id !== undefined)
              .map((item: any) => ({
                id: Number(item.product_id),
                amount: Number(item.amount || 1),
              }))
              .filter((item: any) => !isNaN(item.id) && item.id > 0 && !isNaN(item.amount) && item.amount > 0);
          }
        } catch (e) {
          console.error('Error processing historical_product_prices:', e);
          itemsWithAmount = [];
        }
      }
      
      // Prioridad 2: Si no hay historical_product_prices, usar product_ids y contar ocurrencias
      if (itemsWithAmount.length === 0 && entity.product_ids) {
        const productIdsArray = entity.product_ids
          .split(",")
          .map((p: string) => p.trim())
          .filter((p: string) => p && /^\d+$/.test(p))
          .map((p: string) => Number(p));
        
        // Contar ocurrencias de cada ID
        const productIdsMap = new Map<number, number>();
        productIdsArray.forEach((id: number) => {
          productIdsMap.set(id, (productIdsMap.get(id) || 0) + 1);
        });
        
        // Convertir a array de items con cantidad
        itemsWithAmount = Array.from(productIdsMap.entries()).map(([id, amount]) => ({
          id,
          amount,
        }));
      }
      
      if (itemsWithAmount.length > 0) {
        setProductsItems(itemsWithAmount);
      } else if (isEdit && !entity?.product_ids) {
        setProductsItems([]);
      }
    }
  }, [isEdit, entity?.product_ids, entity?.historical_product_prices]);

  // Procesar servicios con precios históricos si existen (DEBE estar antes de useServiceSheetForm)
  const processedServicesData = useMemo(() => {
    if (!servicesData?.data || !entity?.historical_prices) {
      return servicesData?.data || [];
    }

    // Parsear precios históricos
    let historicalServicePrices: any[] = [];
    try {
      let historicalPrices: any = entity.historical_prices;
      
      if (typeof historicalPrices === 'string') {
        try {
          historicalPrices = JSON.parse(historicalPrices);
        } catch (e1) {
          try {
            historicalPrices = JSON.parse(JSON.parse(historicalPrices));
          } catch (e2) {
            console.error('Error parsing historical_prices:', e2);
          }
        }
      }
      
      if (Array.isArray(historicalPrices)) {
        historicalServicePrices = historicalPrices;
      }
    } catch (e) {
      console.error('Error processing historical_prices:', e);
    }

    // Crear mapa de precios históricos por service_id
    const historicalPricesMap = new Map<number, { price: number; amount: number }>();
    historicalServicePrices.forEach((item: any) => {
      if (item.service_id !== undefined) {
        const serviceId = Number(item.service_id);
        const price = item.price !== undefined ? Number(item.price) : null;
        const amount = item.amount !== undefined ? Number(item.amount) : 1;
        if (!isNaN(serviceId) && price !== null && !isNaN(price)) {
          historicalPricesMap.set(serviceId, { price, amount });
        }
      }
    });

    // Procesar servicios y reemplazar precios si existen en precios históricos
    return servicesData.data.map((service: any) => {
      const serviceId = Number(service.id);
      const historicalData = historicalPricesMap.get(serviceId);
      
      if (historicalData) {
        // Reemplazar el precio con el precio histórico
        return {
          ...service,
          total_price: historicalData.price,
          price: historicalData.price,
        };
      }
      
      return service;
    });
  }, [servicesData?.data, entity?.historical_prices]);

  // Procesar productos con precios históricos si existen (DEBE estar antes de useServiceSheetForm)
  const processedProductsData = useMemo(() => {
    if (!productsData?.data || !entity?.historical_product_prices) {
      return productsData?.data || [];
    }

    // Parsear precios históricos
    let historicalProductPrices: any[] = [];
    try {
      let historicalPrices: any = entity.historical_product_prices;
      
      if (typeof historicalPrices === 'string') {
        try {
          historicalPrices = JSON.parse(historicalPrices);
        } catch (e1) {
          try {
            historicalPrices = JSON.parse(JSON.parse(historicalPrices));
          } catch (e2) {
            console.error('Error parsing historical_product_prices:', e2);
          }
        }
      }
      
      if (Array.isArray(historicalPrices)) {
        historicalProductPrices = historicalPrices;
      }
    } catch (e) {
      console.error('Error processing historical_product_prices:', e);
    }

    // Crear mapa de precios históricos por product_id
    const historicalPricesMap = new Map<number, { price: number; amount: number }>();
    historicalProductPrices.forEach((item: any) => {
      if (item.product_id !== undefined) {
        const productId = Number(item.product_id);
        const price = item.price !== undefined ? Number(item.price) : null;
        const amount = item.amount !== undefined ? Number(item.amount) : 1;
        if (!isNaN(productId) && price !== null && !isNaN(price)) {
          historicalPricesMap.set(productId, { price, amount });
        }
      }
    });

    // Procesar productos y reemplazar precios si existen en precios históricos
    return productsData.data.map((product: any) => {
      const productId = Number(product.id);
      const historicalData = historicalPricesMap.get(productId);
      
      if (historicalData) {
        // Reemplazar el precio con el precio histórico
        return {
          ...product,
          sale_price: historicalData.price,
          price: historicalData.price,
        };
      }
      
      return product;
    });
  }, [productsData?.data, entity?.historical_product_prices]);

  // Formulario (DEBE estar después de processedServicesData y processedProductsData)
  const { formik, loading, handleCancel } = useServiceSheetForm({
    onSuccess,
    onCancel,
    formState,
    client_id,
    isEdit,
    selectedServices,
    selectedProducts,
    entity,
    servicesItems,
    productsItems,
    processedServicesData,
    processedProductsData,
  });

  // Cálculo de totales - usar estado local como fuente de verdad y servicios/productos procesados con precios históricos
  const totalCalculation = useServiceSheetTotalCalculation({
    selectedServices: servicesItems.length > 0 ? servicesItems : selectedServices,
    selectedProducts: productsItems.length > 0 ? productsItems : selectedProducts,
    servicesData: { ...servicesData, data: processedServicesData },
    productsData: { ...productsData, data: processedProductsData },
    formik,
  });

  // NOTA: Ya no sincronizamos desde formik hacia servicesItems/productsItems
  // El estado local (servicesItems/productsItems) es la fuente de verdad
  // Solo se actualiza desde formik durante la inicialización (en los useEffects anteriores)
  
  // CRÍTICO: Sincronizar service_ids, product_ids, historical_prices cuando cambian los items
  // NOTA: multiple_services y multiple_products se actualizan directamente en onItemsChange
  // Este useEffect solo actualiza los campos derivados (service_ids, product_ids, historical_prices)
  useEffect(() => {
    
    // CRÍTICO: Actualizar service_ids y product_ids cuando cambian los items
    // NO repetir IDs, enviar CSV simple y la información de cantidad/precio en historical_prices
    const serviceIdsMap = new Map<number, number>();
    const servicePricesMap = new Map<number, number>(); // Para almacenar precios
    
    servicesItems.forEach((item) => {
      const id = Number(item.id);
      const amount = Math.max(1, Math.floor(item.amount || 1));
      // Si ya existe el ID, sumar la cantidad (evitar duplicados de items)
      if (serviceIdsMap.has(id)) {
        serviceIdsMap.set(id, serviceIdsMap.get(id)! + amount);
      } else {
        serviceIdsMap.set(id, amount);
      }
      
      // Obtener precio del servicio desde processedServicesData
      const service = processedServicesData?.find((s: any) => s.id === id);
      if (service) {
        const price = Number(service.total_price || service.price || 0);
        servicePricesMap.set(id, price);
      }
    });
    
    // Generar CSV simple sin repetir IDs (solo IDs únicos)
    const serviceIdsArray: string[] = Array.from(serviceIdsMap.keys()).map(id => String(id));
    const serviceIdsCsv = serviceIdsArray.length > 0 ? serviceIdsArray.join(",") : null;
    formik.setFieldValue('service_ids', serviceIdsCsv, false);
    
    // Generar historical_prices con formato [{service_id, amount, price}]
    const historicalServices = Array.from(serviceIdsMap.entries()).map(([id, amount]) => ({
      service_id: id,
      amount: amount,
      price: servicePricesMap.get(id) || 0,
    }));
    formik.setFieldValue('historical_prices', historicalServices.length > 0 ? JSON.stringify(historicalServices) : null, false);
    
    // Hacer lo mismo para productos
    const productIdsMap = new Map<number, number>();
    const productPricesMap = new Map<number, number>(); // Para almacenar precios
    
    productsItems.forEach((item) => {
      const id = Number(item.id);
      const amount = Math.max(1, Math.floor(item.amount || 1));
      // Si ya existe el ID, sumar la cantidad (evitar duplicados de items)
      if (productIdsMap.has(id)) {
        productIdsMap.set(id, productIdsMap.get(id)! + amount);
      } else {
        productIdsMap.set(id, amount);
      }
      
      // Obtener precio del producto desde processedProductsData
      const product = processedProductsData?.find((p: any) => p.id === id);
      if (product) {
        const price = Number(product.sale_price || product.price || 0);
        productPricesMap.set(id, price);
      }
    });
    
    // Generar CSV simple sin repetir IDs (solo IDs únicos)
    const productIdsArray: string[] = Array.from(productIdsMap.keys()).map(id => String(id));
    const productIdsCsv = productIdsArray.length > 0 ? productIdsArray.join(",") : null;
    formik.setFieldValue('product_ids', productIdsCsv, false);
    
    // Generar historical_product_prices con formato [{product_id, amount, price}]
    const historicalProducts = Array.from(productIdsMap.entries()).map(([id, amount]) => ({
      product_id: id,
      amount: amount,
      price: productPricesMap.get(id) || 0,
    }));
    formik.setFieldValue('historical_product_prices', historicalProducts.length > 0 ? JSON.stringify(historicalProducts) : null, false);
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [servicesItems, productsItems, processedServicesData, processedProductsData]);

  // Sincronización
  useServiceSheetSynchronization({
    client_id,
    formik,
    setClientId,
    selectedServices,
    selectedProducts,
    setSelectedServices,
    setSelectedProducts,
    isEdit,
    entityId: entity?.id,
  });

  // Refetch cuando se cierran los modales
  useServiceSheetRefetch({
    showModalClient,
    refetchClients,
  });

  return (
    <div className="card">
      <div className="card-header border-0">
        <div className="card-title m-0">
          <h1 className="fw-bolder m-0">
            {isEdit ? "Editar Hoja de Servicio" : "Crear Hoja de Servicio"}
          </h1>
        </div>
      </div>

      <div id="kt_account_profile_details">
        <form onSubmit={formik.handleSubmit} noValidate className="form">
          <div className="card-body border-top p-9">
            <div className="row g-6">
              <div className="col-md-12 d-flex gap-2 justify-content-between flex-column">
                <div className="d-flex gap-2 w-100 col-md-12">
                  <AutoCompleteInput
                    label="Cliente"
                    value={client_id}
                    onChange={(value: any) => {
                      console.log(value, "value");
                      setClientId(value);
                      formik.setFieldValue("client_id", value?.value);
                      formik.setFieldTouched("client_id", true);
                    }}
                    options={
                      clientsData?.data?.map((client: any) => ({
                        value: client.id,
                        name:
                          `${client.fullName || ""} - ${
                            client.document_number || ""
                          }`.trim() || `Cliente ID: ${client.id}`,
                      })) || []
                    }
                    className="col-md-11"
                    required
                  />
                  <button
                    className="btn btn-primary "
                    type="button"
                    onClick={() => {
                      setShowModalClient(true);
                    }}
                  >
                    +
                  </button>
                </div>
                {formik.touched.client_id && formik.errors.client_id && (
                  <div className="text-danger ms-1 mt-2">
                    {formik.errors.client_id}
                  </div>
                )}
              </div>
              <div className="col-md-6">
                <SelectMultipleWithQuantity
                  name="multiple_services"
                  label="Servicios *"
                  options={
                    processedServicesData?.map((service: any) => {
                      // Separar el nombre del precio
                      const serviceName = service.name;
                      const servicePrice = Number(service.total_price || 0);
                      const price = `S/ ${(
                        servicePrice +
                        Number(
                          (
                            servicePrice *
                            0.18
                          ).toFixed(2)
                        )
                      ).toFixed(2)}`;
                      
                      return {
                        value: String(service.id),
                        name: serviceName, // Solo el nombre del servicio
                        price: price, // Precio separado para que siempre sea visible
                      };
                    }) || []
                  }
                  formik={formik}
                  className=""
                  required
                  onItemsChange={(items) => {
                    // CRÍTICO: Actualizar estado local cuando cambian los items
                    // Este es el único lugar donde se actualiza servicesItems
                    setServicesItems(items);
                    // Actualizar formik inmediatamente para evitar problemas de sincronización
                    formik.setFieldValue('multiple_services', items, false);
                  }}
                  initialItems={servicesItems}
                />
              </div>
              <div className="col-md-6">
                <SelectMultipleWithQuantity
                  name="multiple_products"
                  label="Productos"
                  options={
                    processedProductsData?.map((product: any) => {
                      // Determinar color de la etiqueta según la cantidad
                      const cantidad = product.cantidad ?? 0;
                      let badgeColor = "";
                      if (cantidad > 3) {
                        badgeColor = "success"; // Verde
                      } else if (cantidad >= 1 && cantidad <= 3) {
                        badgeColor = "warning"; // Amarillo
                      } else {
                        badgeColor = "danger"; // Rojo
                      }
                      
                      // Separar el nombre del precio y la etiqueta
                      const productName = product.name;
                      const price = `S/ ${(Number(product.sale_price || product.price || 0) + Number((product.sale_price || product.price || 0) * 0.18)).toFixed(2)}`;
                      const badgeHtml = badgeColor 
                        ? `<span class="badge badge-${badgeColor}">${cantidad} unidades</span>`
                        : "";
                      
                      return {
                        value: String(product.id),
                        name: productName, // Solo el nombre del producto
                        price: price, // Precio separado
                        badge: badgeHtml, // Badge separado para que siempre sea visible
                      };
                    }) || []
                  }
                  formik={formik}
                  className=""
                  onItemsChange={(items) => {
                    // CRÍTICO: Actualizar estado local cuando cambian los items
                    // Este es el único lugar donde se actualiza productsItems
                    setProductsItems(items);
                    // Actualizar formik inmediatamente para evitar problemas de sincronización
                    formik.setFieldValue('multiple_products', items, false);
                  }}
                  initialItems={productsItems}
                />
              </div>
              <TextAreaField
                id="extra"
                name="extra"
                label="Extra"
                placeholder="Descripción extra"
                colClass="col-md-12"
                formik={formik}
              />
              <InputField
                id="extra_amount"
                name="extra_amount"
                label="Monto Extra"
                type="text"
                onKeyPress={validateNumberKey}
                colClass="col-md-6"
                formik={formik}
              />
              <div className="col-md-6">
                <InputField
                  id="discount"
                  name="discount"
                  label="Descuento"
                  placeholder="Ej: 10% o 50.00"
                  colClass=""
                  formik={formik}
                  isAutoComplete={false}
                  type="text"
                  onKeyPress={validateNumberKey}
                />
                {formik.touched.discount && formik.errors.discount && (
                  <div className="text-danger ms-1 mt-2">
                    {formik.errors.discount}
                  </div>
                )}
              </div>

              <TextAreaField
                id="observations"
                name="observations"
                label="Observaciones (opcional)"
                colClass="col-md-12"
                formik={formik}
              />
             
         
              <DatePickerFieldText
                name="delivery_date"
                label="Fecha de Entrega"
                formik={formik}
                className="col-md-6"
                required
                minDate={new Date()}
              />

              <div className="d-flex  align-items-center col-md-6">
                <Checkbox
                  id="is_free_delivery"
                  name="is_free_delivery"
                  label="Entrega Gratuita"
                  checked={formik.values.is_free_delivery ?? false}
                  onChange={(checked) => formik.setFieldValue("is_free_delivery", checked)}
                />
              </div>

              <TotalSummary totalCalculation={totalCalculation} />
            </div>
          </div>

          <FormFooter
            isEdit={isEdit}
            handleCancel={handleCancel}
            loading={loading}
            formik={formik}
          />
        </form>
      </div>
      <ModalComponent
        show={showModalClient}
        setShowModal={setShowModalClient}
        title="Nuevo Cliente"
        children={
          <NewWrapperClient
            isModal={true}
            setShowModalClient={setShowModalClient}
          />
        }
      />
    </div>
  );
};
