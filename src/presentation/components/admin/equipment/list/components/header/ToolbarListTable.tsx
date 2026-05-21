import { Link } from "react-router-dom";

export const ToolbarListTable = () => {
  return (
    <div className="d-flex justify-content-end" data-kt-user-table-toolbar="base">
      <Link to="/admin/equipos/nuevo-equipo" className="btn btn-primary">
        Crear Equipo
      </Link>
    </div>
  );
};


