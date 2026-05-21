import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ContexTable } from "../../../presentation/components/admin/inventory/list/ContexTable";
import { NewWrapper } from "../../../presentation/components/admin/inventory/new-item/GenericForm";

const InventoryPage = () => {
    const routesConfig = {
      inventario: {
      title: "inventario",
      component: <ContexTable />,
    },
    "inventarios/nuevo-inventario": {
      title: "Inventarios > Nuevo Inventario",
      component: <NewWrapper />,
    },
    "inventarios/editar/:id": {
      title: "Inventarios > Editar Inventario",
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

export default InventoryPage;
