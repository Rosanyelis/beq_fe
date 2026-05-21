import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ContexTable } from "../../../presentation/components/admin/client/list/ContexTable";
import { NewWrapper } from "../../../presentation/components/admin/client/new-item/GenericForm";

const ClientPage = () => {
  const routesConfig = {
    clientes: {
      title: "clientes",
      component: <ContexTable />,
    },
    "clientes/nuevo-cliente": {
      title: "Clientes > Nuevo Cliente",
      component: <NewWrapper />,
    },
    "clientes/editar/:id": {
      title: "Clientes > Editar Cliente",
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

export default ClientPage;
