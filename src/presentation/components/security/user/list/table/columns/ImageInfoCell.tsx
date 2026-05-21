import clsx from "clsx";
import { FC } from "react";
import { IListItem } from "../../../../../../../domain/models/security/user/userModel";

type Props = {
  item: IListItem;
};
const getInitials = (item: IListItem) => {
  const nameInitial = item?.fullName ? item?.fullName.slice(0, 2).toUpperCase() : "";
  return `${nameInitial}`;
};
export const ImageInfoCell: FC<Props> = ({ item }) => {
  return (
    <div className="d-flex align-items-center">
      <div className="symbol symbol-circle symbol-50px overflow-hidden me-3">
        <div className={clsx("symbol-label fs-3", `bg-light-primary`, `text-primary`)}>{getInitials(item)}</div>
      </div>
      <div className="d-flex flex-column">
        <a href="#" className="text-gray-800 text-hover-primary mb-1">
          {item?.fullName}
        </a>
        <span>{item?.document_type_name} {item?.document_number}</span>
      </div>
    </div>
  );
};
