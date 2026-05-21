import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { Content } from "../../../_metronic/layout/components/content";
import { ReportsDashboard } from "../../../presentation/components/reports/ReportsDashboard";
import { FinancialReport } from "../../../presentation/components/reports/FinancialReport";
import { SalesReport } from "../../../presentation/components/reports/SalesReport";
import { TopProductsReport } from "../../../presentation/components/reports/TopProductsReport";
import { TopServicesReport } from "../../../presentation/components/reports/TopServicesReport";
import { TopClientsReport } from "../../../presentation/components/reports/TopClientsReport";
import { InventoryReport } from "../../../presentation/components/reports/InventoryReport";

const ReportsPage = () => {
  const routesConfig = {
    reportes: {
      title: "Reportes",
      component: <ReportsDashboard />,
    },
    "reportes/financiero": {
      title: "Reportes > Financiero",
      component: <FinancialReport />,
    },
    "reportes/ventas": {
      title: "Reportes > Ventas",
      component: <SalesReport />,
    },
    "reportes/productos": {
      title: "Reportes > Productos Más Vendidos",
      component: <TopProductsReport />,
    },
    "reportes/servicios": {
      title: "Reportes > Servicios Más Solicitados",
      component: <TopServicesReport />,
    },
    "reportes/clientes": {
      title: "Reportes > Clientes",
      component: <TopClientsReport />,
    },
    "reportes/inventario": {
      title: "Reportes > Inventario",
      component: <InventoryReport />,
    },
  };

  return (
    <Routes>
      <Route element={<Outlet />}>
        {Object.entries(routesConfig).map(([path, config]) => (
          <Route
            key={path}
            path={path}
            element={
              <>
                <PageTitle>{config.title}</PageTitle>
                <Content>{config.component}</Content>
              </>
            }
          />
        ))}
      </Route>
    </Routes>
  );
};

export default ReportsPage;

