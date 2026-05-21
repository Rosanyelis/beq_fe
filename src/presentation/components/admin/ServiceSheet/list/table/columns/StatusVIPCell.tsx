import { FC } from "react";

type Props = {
    status?: boolean | number;
};

export const StatusVIPCell: FC<Props> = ({ status }) => (
  <div className="d-flex justify-content-center">
    {
      status == true ? (
        <div className="badge fs-7 badge-light-warning fw-bolder" style={{ padding: "7px", backgroundColor: "#FFD700", color: "#fff" }}>
          VIP
        </div>
      ) : (
        <div className="badge fs-7 badge-light-secondary fw-bolder " style={{ padding: "7px", backgroundColor: "#D3D3D3", color: "#fff" }}>
          Normal
        </div>
      )
    }
  </div>
);
