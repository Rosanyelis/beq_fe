import clsx from "clsx";
import { FC } from "react";
import { IListItem } from "../../../../../../../domain/models/admin/ServiceSheet/ModuleModel";

type Props = {
  item: IListItem;
};
const getInitials = (item: IListItem) => {
  const name = item?.client_name || "";
  const lastnames = item?.client_lastnames || "";
  const fullName = `${name} ${lastnames}`.trim();
  const nameInitial = fullName ? fullName.slice(0, 2).toUpperCase() : "CL";
  return `${nameInitial}`;
};
export const ImageInfoCell: FC<Props> = ({ item }) => {
  const fullName = `${item?.client_name || ""} ${item?.client_lastnames || ""}`.trim();
  return (
    <div className="d-flex align-items-center ">
      <div className="symbol symbol-circle symbol-50px overflow-hidden me-3">
        <div className={clsx("symbol-label fs-3", `bg-light-primary`, `text-primary`)}>{getInitials(item)}</div>
      </div>
      <div className="d-flex flex-column">
        <a href="#" className="text-gray-800 text-hover-primary mb-1">
          {fullName || `Cliente ID: ${item.client_id}`}
        </a>
        <span>{item?.client_document_number || `ID: ${item.client_id}`}</span>
      </div>
    </div>
  );
};
