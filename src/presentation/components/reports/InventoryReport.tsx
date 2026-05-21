import { FC, useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { KTCard } from "../../../_metronic/helpers";
import { getInventoryReport } from "../../../application/useCases/reports/getInventoryReport";
import { DatePickerField } from "../shared/usePrimary/DatePickerField";
import { ListLoading } from "../shared/ListLoading";
import { IInventoryReportResponse } from "../../../domain/models/reports/ModuleModel";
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

export const InventoryReport: FC = () => {
  const [dateState, setDateState] = useState<any>({
    dateStart: null,
    dateFinish: null,
  });
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<ChartJS<"bar"> | null>(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["inventory-report", dateState.dateStart, dateState.dateFinish],
    queryFn: () =>
      getInventoryReport({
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

      // Limitar a top 15 productos para mejor visualización
      const sortedData = [...data].slice(0, 15);
      const labels = sortedData.map((item) => item.product_name);
      const entradas = sortedData.map((item) => item.entradas);
      const salidas = sortedData.map((item) => item.salidas);
      const stockActual = sortedData.map((item) => item.stock_actual);

      chartInstanceRef.current = new ChartJS(ctx, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: "Entradas",
              data: entradas,
              backgroundColor: "rgba(75, 192, 192, 0.6)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 2,
              borderRadius: 6,
              borderSkipped: false,
              hoverBackgroundColor: "rgba(75, 192, 192, 0.9)",
              hoverBorderColor: "rgba(75, 192, 192, 1)",
              hoverBorderWidth: 3,
              animation: {
                duration: 2200,
              },
            },
            {
              label: "Salidas",
              data: salidas,
              backgroundColor: "rgba(255, 99, 132, 0.6)",
              borderColor: "rgba(255, 99, 132, 1)",
              borderWidth: 2,
              borderRadius: 6,
              borderSkipped: false,
              hoverBackgroundColor: "rgba(255, 99, 132, 0.9)",
              hoverBorderColor: "rgba(255, 99, 132, 1)",
              hoverBorderWidth: 3,
              animation: {
                duration: 2200,
              },
            },
            {
              label: "Stock Actual",
              data: stockActual,
              backgroundColor: "rgba(54, 162, 235, 0.6)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              borderRadius: 6,
              borderSkipped: false,
              hoverBackgroundColor: "rgba(54, 162, 235, 0.9)",
              hoverBorderColor: "rgba(54, 162, 235, 1)",
              hoverBorderWidth: 3,
              animation: {
                duration: 2200,
              },
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: {
            duration: 2200,
            easing: "easeInOutQuart" as const,
            delay: (context) => {
              let delay = 0;
              if (context.type === "data" && context.mode === "default") {
                delay = context.dataIndex * 100 + context.datasetIndex * 50;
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
              text: "Movimiento de Inventario",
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
                  return `${context.dataset.label}: ${context.parsed.y}`;
                },
              },
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                color: "rgba(0, 0, 0, 0.05)",
                drawBorder: false,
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
        <h2 className="card-title">Reporte de Inventario</h2>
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
              <div style={{ height: "500px", position: "relative" }}>
                <canvas ref={chartRef}></canvas>
              </div>
            </div>
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Código</th>
                    <th>Entradas</th>
                    <th>Salidas</th>
                    <th>Stock Actual</th>
                    <th>Costo Unitario</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item: IInventoryReportResponse, index: number) => (
                    <tr key={index}>
                      <td>{item.product_name}</td>
                      <td>{item.product_code}</td>
                      <td>{item.entradas}</td>
                      <td>{item.salidas}</td>
                      <td>{item.stock_actual}</td>
                      <td>S/ {typeof item.costo_unitario === "string" ? parseFloat(item.costo_unitario).toFixed(2) : item.costo_unitario.toFixed(2)}</td>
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

