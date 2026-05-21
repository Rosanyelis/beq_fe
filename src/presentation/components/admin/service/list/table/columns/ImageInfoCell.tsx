import clsx from "clsx";
import { FC } from "react";
import { IListItem } from "../../../../../../../domain/models/admin/service/ModuleModel";

type Props = {
  item: IListItem;
};
const getInitials = (item: IListItem) => {
  const name = item?.name || "";
  const nameInitial = name ? name.slice(0, 2).toUpperCase() : "SV";
  return `${nameInitial}`;
};
export const ImageInfoCell: FC<Props> = ({ item }) => {
  return (
    <div className="d-flex align-items-center ">
      <div className="symbol symbol-circle symbol-50px overflow-hidden me-3">
        <div className={clsx("symbol-label fs-3", `bg-light-success`, `text-success`)}>{getInitials(item)}</div>
      </div>
      <div className="d-flex flex-column">
        <a href="#" className="text-gray-800 text-hover-primary mb-1">
          {item?.name || "Sin nombre"}
        </a>
        <span className="text-muted fs-7">{item?.category_name || "Sin categoría"}</span>
      </div>
    </div>
  );
};
