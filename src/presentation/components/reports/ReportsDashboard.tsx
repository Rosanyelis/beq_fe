import { FC } from "react";
import { useNavigate } from "react-router-dom";

export const ReportsDashboard: FC = () => {
  const navigate = useNavigate();

  const reportCards = [
    {
      title: "Reporte Financiero",
      description: "Ingresos, egresos y balance por período",
      route: "/admin/reportes/financiero",
    },
    {
      title: "Reporte de Ventas",
      description: "Análisis de ventas por estado y período",
      route: "/admin/reportes/ventas",
    },
    {
      title: "Productos Más Vendidos",
      description: "Top de productos con mayor venta",
      route: "/admin/reportes/productos",
    },
    {
      title: "Servicios Más Solicitados",
      description: "Top de servicios más demandados",
      route: "/admin/reportes/servicios",
    },
    {
      title: "Clientes Top",
      description: "Clientes con mayor volumen de compras",
      route: "/admin/reportes/clientes",
    },
    {
      title: "Reporte de Inventario",
      description: "Movimientos y stock de inventario",
      route: "/admin/reportes/inventario",
    },
  ];

  return (
    <div className="container-fluid">
      <div className="row g-5 g-xl-8">
        {reportCards.map((card, index) => (
          <div key={index} className="col-xl-4">
            <div className="card card-flush h-xl-100">
              <div className="card-header pt-7">
                <h3 className="card-title align-items-start flex-column">
                  <span className="card-label fw-bold text-gray-800">{card.title}</span>
                  <span className="text-gray-400 mt-1 fw-semibold fs-6">{card.description}</span>
                </h3>
              </div>
              <div className="card-body pt-6">
                <button
                  className="btn btn-primary w-100"
                  onClick={() => navigate(card.route)}
                >
                  Ver Reporte
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

