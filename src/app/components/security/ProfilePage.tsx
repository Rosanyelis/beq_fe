import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ProfileListWrapper } from "../../../presentation/components/security/profile/profile-list/ProfileList";
import { NewProfileWrapper } from "../../../presentation/components/security/profile/new-profile/NewProfile";

const ProfilePage = () => {
  const routesConfig = {
    perfiles: {
      title: "Perfiles",
      component: <ProfileListWrapper />,
    },
    "perfiles/nuevo-perfil": {
      title: "Perfiles > Nuevo Perfil",
      component: <NewProfileWrapper />,
    },
    "perfiles/editar/:id": {
      title: "Perfil > Editar Perfil",
      component: <NewProfileWrapper />,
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

export default ProfilePage;
