import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ContexTable } from "../../../presentation/components/admin/supplier/list/ContexTable";
import { NewWrapper } from "../../../presentation/components/admin/supplier/new-item/GenericForm";

const SupplierPage = () => {
  const routesConfig = {
    proveedores: {
      title: "proveedores",
      component: <ContexTable />,
    },
    "proveedores/nuevo-proveedor": {
      title: "Proveedores > Nuevo Proveedor",
      component: <NewWrapper />,
    },
    "proveedores/editar/:id": {
      title: "Proveedores > Editar Proveedor",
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

export default SupplierPage;
