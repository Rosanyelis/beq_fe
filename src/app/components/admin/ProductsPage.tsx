import { Route, Routes, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";
import { ContexTable } from "../../../presentation/components/admin/product/list/ContexTable";
import { NewWrapper } from "../../../presentation/components/admin/product/new-item/GenericForm";

const ProductsPage = () => {
  const routesConfig = {
    productos: {
      title: "Productos",
      component: <ContexTable />,
    },
    "productos/nuevo-producto": {
      title: "Productos > Nuevo Producto",
      component: <NewWrapper />,
    },
    "productos/editar/:id": {
      title: "Productos > Editar Producto",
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

export default ProductsPage;


