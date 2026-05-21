import { FC } from "react";
import { IListItem } from "../../../../../../../domain/models/admin/variableUnifere/ModuleModel";

type Props = {
  title: string | number | undefined;
};

export const SimpleInfoCell: FC<Props> = ({ title }) => {
  return (
    <div className="d-flex align-items-center justify-content-center">
      <div className="d-flex flex-column">
        <span>{title || "-"}</span>
      </div>
    </div>
  );
};

