import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ContexTable } from "../../../presentation/components/admin/ServiceSheet/list/ContexTable";
import { NewWrapper } from "../../../presentation/components/admin/ServiceSheet/new-item/GenericForm";

const ServiceSheetPage = () => {
  const routesConfig = {
    "hojas-servicio": {
      title: "Hojas de Servicio",
      component: <ContexTable />,
    },
    "hojas-servicio/nueva": {
      title: "Hojas de Servicio > Nueva",
      component: <NewWrapper />,
    },
    "hojas-servicio/editar/:id": {
      title: "Hojas de Servicio > Editar",
      component: <NewWrapper />,
    },
  } as const;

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

export default ServiceSheetPage;
