import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ContexTable } from "../../../presentation/components/finance/fund/list/ContexTable";
import { NewWrapper } from "../../../presentation/components/finance/fund/new-item/GenericForm";

const FundPage = () => {
  const routesConfig = {
    "finanzas/fondos": {
      title: "Fondos",
      component: <ContexTable />,
    },
    "finanzas/fondos/nuevo-fondo": {
      title: "Fondos > Nuevo Fondo",
      component: <NewWrapper />,
    },
    "finanzas/fondos/editar/:id": {
      title: "Fondos > Editar Fondo",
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

export default FundPage;

