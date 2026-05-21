import { Route, Routes, Navigate, Outlet } from "react-router-dom";
import { PageTitle } from "../../../_metronic/layout/core";

const FinancePage = () => {
  const routesConfig = {
    finanzas: {
      title: "Finanzas",
      component: (
        <div className="container-fluid">
          <div className="row g-5 g-xl-8">
            <div className="col-xl-4">
              <div className="card card-flush h-xl-100">
                <div className="card-header pt-7">
                  <h3 className="card-title align-items-start flex-column">
                    <span className="card-label fw-bold text-gray-800">Transacciones</span>
                    <span className="text-gray-400 mt-1 fw-semibold fs-6">Gestión de transacciones financieras</span>
                  </h3>
                </div>
                <div className="card-body pt-6">
                  <p className="text-gray-600 fs-6 mb-4">
                    Administra ingresos, egresos, préstamos y pagos de préstamos.
                  </p>
                  <a href="/admin/finanzas/transacciones" className="btn btn-primary">
                    Ver Transacciones
                  </a>
                </div>
              </div>
            </div>
            <div className="col-xl-4">
              <div className="card card-flush h-xl-100">
                <div className="card-header pt-7">
                  <h3 className="card-title align-items-start flex-column">
                    <span className="card-label fw-bold text-gray-800">Fondos</span>
                    <span className="text-gray-400 mt-1 fw-semibold fs-6">Gestión de fondos</span>
                  </h3>
                </div>
                <div className="card-body pt-6">
                  <p className="text-gray-600 fs-6 mb-4">
                    Administra los diferentes fondos de la empresa.
                  </p>
                  <a href="/admin/finanzas/fondos" className="btn btn-primary">
                    Ver Fondos
                  </a>
                </div>
              </div>
            </div>
            <div className="col-xl-4">
              <div className="card card-flush h-xl-100">
                <div className="card-header pt-7">
                  <h3 className="card-title align-items-start flex-column">
                    <span className="card-label fw-bold text-gray-800">Deudas</span>
                    <span className="text-gray-400 mt-1 fw-semibold fs-6">Gestión de deudas</span>
                  </h3>
                </div>
                <div className="card-body pt-6">
                  <p className="text-gray-600 fs-6 mb-4">
                    Administra deudas con proveedores, miembros y clientes.
                  </p>
                  <a href="/admin/finanzas/deudas" className="btn btn-primary">
                    Ver Deudas
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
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

export default FinancePage;


