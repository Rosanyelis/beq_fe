import React from "react";
import { format, subHours } from "date-fns";

type Props = {
  date: string | Date | null | undefined;
};

export const DateCell: React.FC<Props> = ({ date }) => {
  if (!date) return <span>-</span>;
  console.log({ date });
  const adjustedDate = subHours(new Date(date), 5);
  const formattedDate = format(adjustedDate, "dd/MM/yyyy");
  return <span className="d-flex align-items-center justify-content-center">{formattedDate}</span>;
};
