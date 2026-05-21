import { FC } from "react";

interface TotalCalculation {
  totalServices: number;
  totalProducts: number;
  extraAmount: number;
  discount: number; // Monto calculado del descuento (ya procesado)
  discountDisplay: string; // String original del descuento para mostrar (ej: "10%" o "50.00")
  subtotal: number;
  igvPercentage: number;
  igv: number;
  total: number;
}

interface TotalSummaryProps {
  totalCalculation: TotalCalculation;
}

export const TotalSummary: FC<TotalSummaryProps> = ({ totalCalculation }) => {
  return (
    <div className="col-12 mt-4">
      <div className="card card-flush bg-light">
        <div className="card-body">
          <h3 className="card-title fw-bold mb-4">Resumen de Totales</h3>
          <div className="d-flex flex-column gap-3">
            <div className="d-flex justify-content-between align-items-center">
              <span className="text-muted fs-6">Total Servicios:</span>
              <span className="fw-bold fs-5">
                S/ {totalCalculation.totalServices.toFixed(2)}
              </span>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <span className="text-muted fs-6">Total Productos:</span>
              <span className="fw-bold fs-5">
                S/ {totalCalculation.totalProducts.toFixed(2)}
              </span>
            </div>
            {totalCalculation.extraAmount > 0 && (
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-muted fs-6">Monto Extra:</span>
                <span className="fw-bold fs-5">
                  S/ {totalCalculation.extraAmount.toFixed(2)}
                </span>
              </div>
            )}
            {totalCalculation.discount > 0 && (
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-muted fs-6">Descuento:</span>
                <span className="fw-bold fs-5 text-danger">
                  - S/ {totalCalculation.discount.toFixed(2)}
                  {totalCalculation.discountDisplay && totalCalculation.discountDisplay.endsWith("%") && (
                    <span className="text-muted fs-7 ms-1">({totalCalculation.discountDisplay})</span>
                  )}
                </span>
              </div>
            )}
            <div className="separator separator-dashed my-2"></div>
            <div className="d-flex justify-content-between align-items-center">
              <span className="fw-bold fs-5">Subtotal:</span>
              <span className="fw-bold fs-5">
                S/ {totalCalculation.subtotal.toFixed(2)}
              </span>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <span className="text-muted fs-6">
                IGV ({totalCalculation.igvPercentage}%):
              </span>
              <span className="fw-bold fs-5">
                S/ {totalCalculation.igv.toFixed(2)}
              </span>
            </div>
            <div className="separator separator-dashed my-2"></div>
            <div className="d-flex justify-content-between align-items-center">
              <span className="fw-bold fs-4">Total:</span>
              <span className="fw-bolder fs-3 text-primary">
                S/ {totalCalculation.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

