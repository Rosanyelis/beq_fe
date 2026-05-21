import clsx from "clsx";
import { FC } from "react";
import { IListItem } from "../../../../../../../domain/models/admin/inventory/ModuleModel";

type Props = {
  item: IListItem;
};
const getInitials = (item: IListItem) => {
  const name = item?.store_name || "";
  const fullName = `${name}`.trim();
  const nameInitial = fullName ? fullName.slice(0, 2).toUpperCase() : fullName.slice(0, 1).toUpperCase();
  return `${nameInitial}`;
};
export const ImageInfoCell: FC<Props> = ({ item }) => {
  const fullName = `${item?.store_name || ""}`.trim();
  return (
    <div className="d-flex align-items-center ">
      <div className="symbol symbol-circle symbol-50px overflow-hidden me-3">
        <div className={clsx("symbol-label fs-3", `bg-light-primary`, `text-primary`)}>{getInitials(item)}</div>
      </div>
      <div className="d-flex flex-column">
        <a href="#" className="text-gray-800 text-hover-primary mb-1">
          {item?.articulo_name || "Sin nombre"}
        </a>
        <span> {fullName}</span>
      </div>
    </div>
  );
};
