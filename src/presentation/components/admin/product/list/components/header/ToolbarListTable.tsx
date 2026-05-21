import { Link } from "react-router-dom";

export const ToolbarListTable = () => {
  return (
    <div className="d-flex justify-content-end" data-kt-user-table-toolbar="base">
      <Link to="/admin/productos/nuevo-producto" className="btn btn-primary">
        Nuevo Producto
      </Link>
    </div>
  );
};


