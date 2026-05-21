import { FC, useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { KTCard } from "../../../_metronic/helpers";
import { getFinancialReport } from "../../../application/useCases/reports/getFinancialReport";
import { DatePickerField } from "../shared/usePrimary/DatePickerField";
import { ListLoading } from "../shared/ListLoading";
import { IFinancialReportResponse } from "../../../domain/models/reports/ModuleModel";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const FinancialReport: FC = () => {
  const [dateState, setDateState] = useState<any>({
    dateStart: null,
    dateFinish: null,
  });
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<ChartJS<"line"> | null>(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["financial-report", dateState.dateStart, dateState.dateFinish],
    queryFn: () =>
      getFinancialReport({
        startDate: dateState.dateStart ? new Date(dateState.dateStart).toISOString() : undefined,
        endDate: dateState.dateFinish ? new Date(dateState.dateFinish).toISOString() : undefined,
      }),
    enabled: false,
  });

  useEffect(() => {
    if (data && data.length > 0 && chartRef.current) {
      const ctx = chartRef.current.getContext("2d");
      if (!ctx) return;

      // Destruir gráfica anterior si existe
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }

      const labels = data.map((item) => new Date(item.date).toLocaleDateString("es-ES"));
      const ingresos = data.map((item) =>
        typeof item.ingresos === "string" ? parseFloat(item.ingresos) : item.ingresos
      );
      const egresos = data.map((item) =>
        typeof item.egresos === "string" ? parseFloat(item.egresos) : item.egresos
      );
      const balance = data.map((item) =>
        typeof item.balance === "string" ? parseFloat(item.balance) : item.balance
      );

      chartInstanceRef.current = new ChartJS(ctx, {
        type: "line",
        data: {
          labels,
          datasets: [
            {
              label: "Ingresos",
              data: ingresos,
              borderColor: "rgb(75, 192, 192)",
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              borderWidth: 3,
              pointRadius: 5,
              pointHoverRadius: 8,
              pointBackgroundColor: "rgb(75, 192, 192)",
              pointBorderColor: "#fff",
              pointBorderWidth: 2,
              pointHoverBackgroundColor: "#fff",
              pointHoverBorderColor: "rgb(75, 192, 192)",
              tension: 0.4,
              fill: true,
              animation: {
                duration: 2000,
              },
            },
            {
              label: "Egresos",
              data: egresos,
              borderColor: "rgb(255, 99, 132)",
              backgroundColor: "rgba(255, 99, 132, 0.2)",
              borderWidth: 3,
              pointRadius: 5,
              pointHoverRadius: 8,
              pointBackgroundColor: "rgb(255, 99, 132)",
              pointBorderColor: "#fff",
              pointBorderWidth: 2,
              pointHoverBackgroundColor: "#fff",
              pointHoverBorderColor: "rgb(255, 99, 132)",
              tension: 0.4,
              fill: true,
              animation: {
                duration: 2000,
              },
            },
            {
              label: "Balance",
              data: balance,
              borderColor: "rgb(54, 162, 235)",
              backgroundColor: "rgba(54, 162, 235, 0.2)",
              borderWidth: 3,
              pointRadius: 5,
              pointHoverRadius: 8,
              pointBackgroundColor: "rgb(54, 162, 235)",
              pointBorderColor: "#fff",
              pointBorderWidth: 2,
              pointHoverBackgroundColor: "#fff",
              pointHoverBorderColor: "rgb(54, 162, 235)",
              tension: 0.4,
              fill: true,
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
            easing: "easeInOutQuart" as const,
            delay: (context) => {
              let delay = 0;
              if (context.type === "data" && context.mode === "default") {
                delay = context.dataIndex * 100;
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
              text: "Evolución Financiera",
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
                  return `${context.dataset.label}: S/ ${context.parsed.y.toFixed(2)}`;
                },
              },
            },
          },
          scales: {
            y: {
              beginAtZero: true,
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
        <h2 className="card-title">Reporte Financiero</h2>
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
                    <th>Fecha</th>
                    <th>Ingresos</th>
                    <th>Egresos</th>
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item: IFinancialReportResponse, index: number) => (
                    <tr key={index}>
                      <td>{new Date(item.date).toLocaleDateString("es-ES")}</td>
                      <td>S/ {typeof item.ingresos === "string" ? parseFloat(item.ingresos).toFixed(2) : item.ingresos.toFixed(2)}</td>
                      <td>S/ {typeof item.egresos === "string" ? parseFloat(item.egresos).toFixed(2) : item.egresos.toFixed(2)}</td>
                      <td>S/ {typeof item.balance === "string" ? parseFloat(item.balance).toFixed(2) : item.balance.toFixed(2)}</td>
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

