import { useMemo } from "react";
import { FormikProps } from "formik";
import {
  ICreateModuleRequest,
  IUpdateModuleRequest,
} from "../../../../../../../domain/models/admin/ServiceSheet/ModuleModel";

interface ItemWithQuantity {
  id: number;
  amount: number;
}

interface UseServiceSheetTotalCalculationProps {
  selectedServices: string[] | Array<ItemWithQuantity>;
  selectedProducts: string[] | Array<ItemWithQuantity>;
  servicesData: any;
  productsData: any;
  formik: FormikProps<
    | ICreateModuleRequest
    | (IUpdateModuleRequest & {
        multiple_services?: string[] | Array<{ id: number; amount: number }>;
        multiple_products?: string[] | Array<{ id: number; amount: number }>;
      })
  >;
}

export const useServiceSheetTotalCalculation = ({
  selectedServices,
  selectedProducts,
  servicesData,
  productsData,
  formik,
}: UseServiceSheetTotalCalculationProps) => {
  // Calcular los valores sin efectos secundarios
  const totalCalculation = useMemo(() => {
    // Verificar si selectedServices es array de objetos con cantidad o array de strings
    const isServicesWithQuantity = selectedServices.length > 0 && 
      typeof selectedServices[0] === 'object' && 'id' in selectedServices[0];
    
    // Suma de servicios seleccionados (con soporte para cantidades)
    const totalServices = isServicesWithQuantity
      ? (selectedServices as Array<ItemWithQuantity>).reduce((sum, item) => {
          const service = servicesData?.data?.find(
            (s: any) => s.id === item.id
          );
          const price = service?.total_price || 0;
          const amount = Math.max(1, item.amount || 1);
          return sum + (price * amount);
        }, 0)
      : (selectedServices as string[]).reduce((sum, serviceId) => {
          const service = servicesData?.data?.find(
            (s: any) => s.id.toString() === serviceId.toString()
          );
          return sum + (service?.total_price || 0);
        }, 0);

    // Verificar si selectedProducts es array de objetos con cantidad o array de strings
    const isProductsWithQuantity = selectedProducts.length > 0 && 
      typeof selectedProducts[0] === 'object' && 'id' in selectedProducts[0];

    // Suma de productos seleccionados (con soporte para cantidades)
    const totalProducts = isProductsWithQuantity
      ? (selectedProducts as Array<ItemWithQuantity>).reduce((sum, item) => {
          const product = productsData?.data?.find(
            (p: any) => p.id === item.id
          );
          const price = product?.sale_price || product?.price || 0;
          const amount = Math.max(1, item.amount || 1);
          return sum + (price * amount);
        }, 0)
      : (selectedProducts as string[]).reduce((sum, productId) => {
          const product = productsData?.data?.find(
            (p: any) => p.id.toString() === productId.toString()
          );
          return sum + ((product as any)?.price || 0);
        }, 0);

    // Monto extra de servicios no registrados
    // El monto extra ya viene con IGV incluido, así que debemos separarlo
    const extraAmountWithIGV =
      parseFloat((formik.values as any).extra_amount?.toString() || "0") || 0;
    // Separar el valor base: monto_con_igv / 1.18 (ej: 118 / 1.18 = 100)
    const extraAmountBase = extraAmountWithIGV > 0 ? extraAmountWithIGV / 1.18 : 0;
    const extraAmountIGV = extraAmountWithIGV - extraAmountBase;

    // Descuento - puede ser porcentaje (ej: "10%") o monto fijo (ej: "50.00")
    const discountValue = (formik.values as any).discount?.toString()?.trim() || "";
    let discountAmount = 0;
    let discountBase = 0;
    let discountIGV = 0;
    let discountDisplay = "";
    if (discountValue) {
      discountDisplay = discountValue;
      if (discountValue.endsWith("%")) {
        // Es porcentaje: calcular sobre el subtotal (sin IGV)
        const percentage = parseFloat(discountValue.replace("%", "")) || 0;
        const subtotalBeforeDiscount = totalServices + totalProducts + extraAmountBase;
        discountBase = subtotalBeforeDiscount * (percentage / 100);
        // El descuento como porcentaje se aplica al subtotal sin IGV
        discountAmount = discountBase;
      } else {
        // Es monto fijo - el monto ya viene con IGV incluido
        const discountWithIGV = parseFloat(discountValue) || 0;
        // Separar el valor base: monto_con_igv / 1.18 (ej: 118 / 1.18 = 100)
        discountBase = discountWithIGV > 0 ? discountWithIGV / 1.18 : 0;
        discountIGV = discountWithIGV - discountBase;
        discountAmount = discountBase;
      }
    }

    // Subtotal (servicios + productos + extra_amount_base - descuento_base)
    const subtotal = totalServices + totalProducts + extraAmountBase - discountAmount;

    // IGV (18% en Perú según la API)
    const igvPercentage = 18;
    // El IGV se calcula sobre el subtotal (que ya incluye extraAmountBase)
    // Si hay descuento fijo con IGV, restamos su IGV
    const igvFromSubtotal = subtotal * (igvPercentage / 100);
    const igv = igvFromSubtotal - discountIGV;

    // Total final (subtotal + IGV)
    const total = subtotal + igv;

    return {
      totalServices,
      totalProducts,
      extraAmount: extraAmountBase, // Valor base sin IGV
      extraAmountWithIGV: extraAmountWithIGV, // Valor con IGV incluido (para mostrar)
      extraAmountIGV: extraAmountIGV, // IGV del monto extra
      discount: discountAmount, // Valor base del descuento
      discountBase: discountBase, // Valor base del descuento
      discountIGV: discountIGV, // IGV del descuento (si es monto fijo)
      discountDisplay: discountDisplay,
      subtotal,
      igvPercentage,
      igv,
      total,
    };
  }, [
    selectedServices,
    selectedProducts,
    (formik.values as any).extra_amount,
    (formik.values as any).discount,
    servicesData,
    productsData,
  ]);

  // Nota: total_price NO se actualiza en formik porque el backend lo calcula
  // Este cálculo es solo para mostrar en la UI (TotalSummary)

  return totalCalculation;
};

