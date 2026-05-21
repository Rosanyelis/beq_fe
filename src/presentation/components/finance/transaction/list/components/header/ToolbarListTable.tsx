import { useNavigate } from "react-router-dom";

export const ToolbarListTable = () => {
  const navigate = useNavigate();

  const navigateNewPage = () => {
    navigate("/admin/finanzas/transacciones/nueva-transaccion");
  };

  return (
    <div className="d-flex justify-content-end" data-kt-user-table-toolbar="base">
      <button type="button" className="btn btn-primary" onClick={navigateNewPage}>
        CREAR TRANSACCIÓN
      </button>
    </div>
  );
};

