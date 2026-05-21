import { Route, Routes, Outlet } from 'react-router-dom'
import { PageTitle } from '../../../_metronic/layout/core'
import { RolesListWrapper } from '../../../presentation/components/security/roles/roles-list/RolList'
import { NewRolWrapper } from '../../../presentation/components/security/roles/new-rol/NewRol'

const RolesPage = () => {
  const routesConfig = {
    roles: {
      title: 'Roles',
      component: <RolesListWrapper />,
    },
    'roles/nuevo-rol': {
      title: 'Roles > Nuevo Rol',
      component: <NewRolWrapper />,
    },
    'roles/editar/:id': {
      title: 'Roles > Editar Rol',
      component: <NewRolWrapper />,
    },
  }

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
  )
}

export default RolesPage
