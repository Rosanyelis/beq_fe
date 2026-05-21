import { FC } from "react";

type Props = {
    status?: boolean | number;
};

 export const StatusCell: FC<Props> = ({ status }) => (
  <div className="d-flex justify-content-center">
    {
      status == true ? (
        <div className="badge fs-7 badge-light-success fw-bolder" style={{ padding: "7px" }}>
          Activo
        </div>
      ) : (
        <div className="badge fs-7 badge-light-danger fw-bolder" style={{ padding: "7px" }}>
          Inactivo
        </div>
      )
      // : IdentityStatus === 'Bloqueado' ? (
      //   <div className="badge fs-7 badge-light-info fw-bolder" style={{ padding: '7px' }}>Bloqueado</div>
      // )
    }
  </div>
);

