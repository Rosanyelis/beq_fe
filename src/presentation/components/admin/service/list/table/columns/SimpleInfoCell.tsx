import { FC } from "react";
import { IListItem } from "../../../../../../../domain/models/admin/service/ModuleModel";

type Props = {
  title: string | number | undefined | null;
};

export const SimpleInfoCell: FC<Props> = ({ title }) => {
  return (
    <div className="d-flex align-items-center justify-content-center">
      <div className="d-flex flex-column justify-content-center">
        <span>{title || "-"}</span>
      </div>
    </div>
  );
};
