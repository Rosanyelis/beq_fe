import clsx from "clsx";
import { FC } from "react";
import { IListItem } from "../../../../../../../domain/models/admin/supplier/ModuleModel";

type Props = {
  item: IListItem;
};
const getInitials = (item: IListItem) => {
  const name = item?.name || "";
  const lastnames = item?.lastnames || "";
  const fullName = `${name} ${lastnames}`.trim();
  const nameInitial = fullName ? fullName.slice(0, 2).toUpperCase() : "CL";
  return `${nameInitial}`;
};
export const ImageInfoCell: FC<Props> = ({ item }) => {
  const fullName = `${item?.name || ""} ${item?.lastnames || ""}`.trim();
  return (
    <div className="d-flex align-items-center ">
      <div className="symbol symbol-circle symbol-50px overflow-hidden me-3">
        <div className={clsx("symbol-label fs-3", `bg-light-primary`, `text-primary`)}>{getInitials(item)}</div>
      </div>
      <div className="d-flex flex-column">
        <a href="#" className="text-gray-800 text-hover-primary mb-1">
          {fullName || "Sin nombre"}
        </a>
        <span>{item?.document_type_name} {item?.document_number}</span>
      </div>
    </div>
  );
};
