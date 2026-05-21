import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ContexTable } from "../../../presentation/components/security/user/list/ContexTable";
import { NewWrapper } from "../../../presentation/components/security/user/new-item/GenericForm";

const UsersPage = () => {
  const routesConfig = {
    usuarios: {
      title: "Usuarios",
      component: <ContexTable />,
    },
    "usuarios/nuevo-usuario": {
      title: "Usuarios > Nuevo Usuario",
      component: <NewWrapper />,
    },
    "usuarios/editar/:id": {
      title: "Usuarios > Editar Usuario",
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

export default UsersPage;
