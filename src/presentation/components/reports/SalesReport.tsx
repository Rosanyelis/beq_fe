import { FC, useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { KTCard } from "../../../_metronic/helpers";
import { getSalesReport } from "../../../application/useCases/reports/getSalesReport";
import { DatePickerField } from "../shared/usePrimary/DatePickerField";
import { ListLoading } from "../shared/ListLoading";
import { ISalesReportResponse } from "../../../domain/models/reports/ModuleModel";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export const SalesReport: FC = () => {
  const [dateState, setDateState] = useState<any>({
    dateStart: null,
    dateFinish: null,
  });
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<ChartJS<"bar"> | null>(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["sales-report", dateState.dateStart, dateState.dateFinish],
    queryFn: () =>
      getSalesReport({
        startDate: dateState.dateStart ? new Date(dateState.dateStart).toISOString() : undefined,
        endDate: dateState.dateFinish ? new Date(dateState.dateFinish).toISOString() : undefined,
      }),
    enabled: false,
  });

  useEffect(() => {
    if (data && data.length > 0 && chartRef.current) {
      const ctx = chartRef.current.getContext("2d");
      if (!ctx) return;

      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }

      const labels = data.map((item) => item.status);
      const totales = data.map((item) =>
        typeof item.total === "string" ? parseFloat(item.total) : item.total
      );
      const cantidades = data.map((item) => item.cantidad);

      chartInstanceRef.current = new ChartJS(ctx, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: "Total Ventas (S/)",
              data: totales,
              backgroundColor: "rgba(54, 162, 235, 0.6)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              borderRadius: 8,
              borderSkipped: false,
              hoverBackgroundColor: "rgba(54, 162, 235, 0.8)",
              hoverBorderColor: "rgba(54, 162, 235, 1)",
              hoverBorderWidth: 3,
              animation: {
                duration: 2000,
              },
            },
            {
              label: "Cantidad",
              data: cantidades,
              backgroundColor: "rgba(255, 99, 132, 0.6)",
              borderColor: "rgba(255, 99, 132, 1)",
              borderWidth: 2,
              borderRadius: 8,
              borderSkipped: false,
              hoverBackgroundColor: "rgba(255, 99, 132, 0.8)",
              hoverBorderColor: "rgba(255, 99, 132, 1)",
              hoverBorderWidth: 3,
              yAxisID: "y1",
              animation: {
                duration: 2000,
              },
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: {
            duration: 2000,
            easing: "easeInOutBounce" as const,
            delay: (context) => {
              let delay = 0;
              if (context.type === "data" && context.mode === "default") {
                delay = context.dataIndex * 150;
              }
              return delay;
            },
          },
          transitions: {
            show: {
              animations: {
                x: {
                  from: 0,
                },
                y: {
                  from: 0,
                },
              },
            },
            hide: {
              animations: {
                x: {
                  to: 0,
                },
                y: {
                  to: 0,
                },
              },
            },
          },
          interaction: {
            intersect: false,
            mode: "index" as const,
          },
          plugins: {
            legend: {
              position: "top" as const,
              animation: {
                animateRotate: true,
                animateScale: true,
              },
            },
            title: {
              display: true,
              text: "Ventas por Estado",
              animation: {
                animateRotate: true,
              },
            },
            tooltip: {
              enabled: true,
              animation: {
                animateRotate: true,
              },
              callbacks: {
                label: function (context) {
                  if (context.datasetIndex === 0) {
                    return `Total: S/ ${context.parsed.y.toFixed(2)}`;
                  }
                  return `Cantidad: ${context.parsed.y}`;
                },
              },
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              position: "left" as const,
              ticks: {
                callback: function (value) {
                  return `S/ ${Number(value).toFixed(2)}`;
                },
              },
              grid: {
                color: "rgba(0, 0, 0, 0.05)",
                drawBorder: false,
              },
            },
            y1: {
              beginAtZero: true,
              position: "right" as const,
              grid: {
                drawOnChartArea: false,
              },
            },
            x: {
              grid: {
                color: "rgba(0, 0, 0, 0.05)",
                drawBorder: false,
              },
            },
          },
        },
      });
    }

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [data]);

  const handleDateChange = (dates: string, type: string) => {
    setDateState({ ...dateState, [type]: dates[0] });
  };

  const handleSearch = () => {
    refetch();
  };

  return (
    <KTCard>
      <div className="card-header">
        <h2 className="card-title">Reporte de Ventas</h2>
      </div>
      <div className="card-body">
        <div className="row mb-6 gap-4">
          <DatePickerField
            label="Fecha inicio"
            value={dateState.dateStart}
            onChange={(dates: any) => handleDateChange(dates, "dateStart")}
          />
          <DatePickerField
            label="Fecha fin"
            value={dateState.dateFinish}
            onChange={(dates: any) => handleDateChange(dates, "dateFinish")}
          />
          <div className="d-flex align-items-end">
            <button className="btn btn-primary" onClick={handleSearch}>
              Buscar
            </button>
          </div>
        </div>

        {isLoading && <ListLoading itemName="Reporte" />}

        {data && data.length > 0 && (
          <>
            <div className="mb-6">
              <div style={{ height: "400px", position: "relative" }}>
                <canvas ref={chartRef}></canvas>
              </div>
            </div>
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Estado</th>
                    <th>Cantidad</th>
                    <th>Subtotal Servicios</th>
                    <th>Subtotal Productos</th>
                    <th>Monto Extra</th>
                    <th>Descuento</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item: ISalesReportResponse, index: number) => (
                    <tr key={index}>
                      <td>{item.status}</td>
                      <td>{item.cantidad}</td>
                      <td>S/ {typeof item.subtotal_servicios === "string" ? parseFloat(item.subtotal_servicios).toFixed(2) : item.subtotal_servicios.toFixed(2)}</td>
                      <td>S/ {typeof item.subtotal_productos === "string" ? parseFloat(item.subtotal_productos).toFixed(2) : item.subtotal_productos.toFixed(2)}</td>
                      <td>S/ {typeof item.extra_amount === "string" ? parseFloat(item.extra_amount).toFixed(2) : item.extra_amount.toFixed(2)}</td>
                      <td>S/ {typeof item.discount === "string" ? parseFloat(item.discount).toFixed(2) : item.discount.toFixed(2)}</td>
                      <td>S/ {typeof item.total === "string" ? parseFloat(item.total).toFixed(2) : item.total.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {data && data.length === 0 && !isLoading && (
          <div className="text-center py-10">
            <p>No se encontraron datos para el período seleccionado</p>
          </div>
        )}
      </div>
    </KTCard>
  );
};

