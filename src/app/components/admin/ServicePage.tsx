import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ContexTable } from "../../../presentation/components/admin/service/list/ContexTable";
import { NewWrapper } from "../../../presentation/components/admin/service/new-item/GenericForm";

const ServicePage = () => {
  const routesConfig = {
    servicios: {
      title: "servicios",
      component: <ContexTable />,
    },
    "servicios/nuevo-servicio": {
      title: "Servicios > Nuevo Servicio",
      component: <NewWrapper />,
    },
    "servicios/editar/:id": {
      title: "Servicios > Editar Servicio",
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

export default ServicePage;
