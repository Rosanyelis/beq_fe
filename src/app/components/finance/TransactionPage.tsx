import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ContexTable } from "../../../presentation/components/finance/transaction/list/ContexTable";
import { NewWrapper } from "../../../presentation/components/finance/transaction/new-item/GenericForm";

const TransactionPage = () => {
  const routesConfig = {
    "finanzas/transacciones": {
      title: "Transacciones",
      component: <ContexTable />,
    },
    "finanzas/transacciones/nueva-transaccion": {
      title: "Finanzas > Nueva Transacción",
      component: <NewWrapper />,
    },
    "finanzas/transacciones/editar/:id": {
      title: "Finanzas > Editar Transacción",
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

export default TransactionPage;
