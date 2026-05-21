import { FC } from "react";

type Props = {
  date: Date | string | undefined;
};

export const DateCell: FC<Props> = ({ date }) => {
  if (!date) return <span>-</span>;
  
  const dateObj = typeof date === "string" ? new Date(date) : date;
  const formattedDate = dateObj.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  return (
    <div className="d-flex align-items-center justify-content-center">
      <span>{formattedDate}</span>
    </div>
  );
};

