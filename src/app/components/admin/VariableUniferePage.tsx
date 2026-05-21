import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ContexTable } from "../../../presentation/components/admin/variableUnifere/list/ContexTable";
import { NewWrapper } from "../../../presentation/components/admin/variableUnifere/new-item/GenericForm";

const VariableUniferePage = () => {
  const routesConfig = {
    "variables-unifere": {
      title: "Variables Unificadas",
      component: <ContexTable />,
    },
    "variables-unifere/nuevo-variable-unifere": {
      title: "Variables Unificadas > Nuevo Registro",
      component: <NewWrapper />,
    },
    "variables-unifere/editar/:id": {
      title: "Variables Unificadas > Editar Registro",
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

export default VariableUniferePage;
