import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ContexTable } from "../../../presentation/components/finance/debt/list/ContexTable";
import { NewWrapper } from "../../../presentation/components/finance/debt/new-item/GenericForm";

const DebtPage = () => {
  const routesConfig = {
    "finanzas/deudas": {
      title: "Deudas",
      component: <ContexTable />,
    },
    "finanzas/deudas/nueva-deuda": {
      title: "Deudas > Nueva Deuda",
      component: <NewWrapper />,
    },
    "finanzas/deudas/editar/:id": {
      title: "Deudas > Editar Deuda",
      component: <NewWrapper />,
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
                {config.component}
              </>
            }
          />
        ))}
      </Route>
    </Routes>
  );
};

export default DebtPage;

