import { FC } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { KTIcon } from "../../../../../../_metronic/helpers";

export const Header: FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  return (
    <div className="card-header border-0 pt-6">
      <div className="card-title">
        <div className="d-flex align-items-center position-relative my-1">
          <div className="position-absolute ms-6 cursor-pointer" onClick={() => navigate(-1)}>
            <KTIcon iconName="arrow-left" className="fs-3" />
          </div>
          <h2 className="fw-bold m-0 ms-14">{isEdit ? "Editar Transacción" : "Nueva Transacción"}</h2>
        </div>
      </div>
    </div>
  );
};

