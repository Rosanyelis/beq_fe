import { FC, useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { KTCard } from "../../../_metronic/helpers";
import { getTopProductsReport } from "../../../application/useCases/reports/getTopProductsReport";
import { DatePickerField } from "../shared/usePrimary/DatePickerField";
import { ListLoading } from "../shared/ListLoading";
import { ITopProductsReportResponse } from "../../../domain/models/reports/ModuleModel";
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

export const TopProductsReport: FC = () => {
  const [dateState, setDateState] = useState<any>({
    dateStart: null,
    dateFinish: null,
  });
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<ChartJS<"bar"> | null>(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["top-products-report", dateState.dateStart, dateState.dateFinish],
    queryFn: () =>
      getTopProductsReport({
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

      // Ordenar por cantidad vendida descendente y tomar top 10
      const sortedData = [...data].sort((a, b) => b.cantidad_vendida - a.cantidad_vendida).slice(0, 10);
      const labels = sortedData.map((item) => item.product_name);
      const cantidades = sortedData.map((item) => item.cantidad_vendida);
      const totales = sortedData.map((item) =>
        typeof item.total_ventas === "string" ? parseFloat(item.total_ventas) : item.total_ventas
      );

      chartInstanceRef.current = new ChartJS(ctx, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: "Cantidad Vendida",
              data: cantidades,
              backgroundColor: "rgba(75, 192, 192, 0.6)",
              borderColor: "rgba(75, 192, 192, 1)",
              borderWidth: 2,
              borderRadius: 6,
              borderSkipped: false,
              hoverBackgroundColor: "rgba(75, 192, 192, 0.9)",
              hoverBorderColor: "rgba(75, 192, 192, 1)",
              hoverBorderWidth: 3,
              animation: {
                duration: 2500,
              },
            },
            {
              label: "Total Ventas (S/)",
              data: totales,
              backgroundColor: "rgba(54, 162, 235, 0.6)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 2,
              borderRadius: 6,
              borderSkipped: false,
              hoverBackgroundColor: "rgba(54, 162, 235, 0.9)",
              hoverBorderColor: "rgba(54, 162, 235, 1)",
              hoverBorderWidth: 3,
              xAxisID: "x1",
              animation: {
                duration: 2500,
              },
            },
          ],
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          animation: {
            duration: 2500,
            easing: "easeInOutElastic" as const,
            delay: (context) => {
              let delay = 0;
              if (context.type === "data" && context.mode === "default") {
                delay = context.dataIndex * 120;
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
              text: "Top 10 Productos Más Vendidos",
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
                    return `Cantidad: ${context.parsed.x}`;
                  }
                  return `Total: S/ ${context.parsed.x.toFixed(2)}`;
                },
              },
            },
          },
          scales: {
            x: {
              beginAtZero: true,
              ticks: {
                callback: function (value) {
                  return Number(value).toFixed(0);
                },
              },
              grid: {
                color: "rgba(0, 0, 0, 0.05)",
                drawBorder: false,
              },
            },
            x1: {
              beginAtZero: true,
              position: "top" as const,
              grid: {
                drawOnChartArea: false,
              },
              ticks: {
                callback: function (value) {
                  return `S/ ${Number(value).toFixed(2)}`;
                },
              },
            },
            y: {
              beginAtZero: true,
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
        <h2 className="card-title">Productos Más Vendidos</h2>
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
                    <th>Cantidad Vendida</th>
                    <th>Total Ventas</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item: ITopProductsReportResponse, index: number) => (
                    <tr key={index}>
                      <td>{item.product_name}</td>
                      <td>{item.product_code}</td>
                      <td>{item.cantidad_vendida}</td>
                      <td>S/ {typeof item.total_ventas === "string" ? parseFloat(item.total_ventas).toFixed(2) : item.total_ventas.toFixed(2)}</td>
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

