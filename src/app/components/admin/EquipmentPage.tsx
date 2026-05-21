import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ContexTable } from "../../../presentation/components/admin/equipment/list/ContexTable";
import { NewWrapper } from "../../../presentation/components/admin/equipment/new-item/GenericForm";

const EquipmentPage = () => {
  const routesConfig = {
    equipos: {
      title: "Equipos",
      component: <ContexTable />,
    },
    "equipos/nuevo-equipo": {
      title: "Equipos > Nuevo Equipo",
      component: <NewWrapper />,
    },
    "equipos/editar/:id": {
      title: "Equipos > Editar Equipo",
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

export default EquipmentPage;


