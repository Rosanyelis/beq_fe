import { FC } from "react";

type Props = {
  value: number | null | undefined;
  format?: "currency" | "number" | "decimal";
  prefix?: string;
  suffix?: string;
};

export const NumberInfoCell: FC<Props> = ({ 
  value, 
  format = "number",
  prefix = "",
  suffix = "" 
}) => {
  if (value === null || value === undefined) {
    return (
      <div className="d-flex align-items-center justify-content-center">
        <span className="text-muted">-</span>
      </div>
    );
  }

  let formattedValue: string;

  switch (format) {
    case "currency":
      formattedValue = new Intl.NumberFormat("es-PE", {
        style: "currency",
        currency: "PEN",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
      break;
    case "decimal":
      formattedValue = new Intl.NumberFormat("es-PE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
      break;
    default:
      formattedValue = value.toString();
  }

  return (
    <div className="d-flex align-items-center justify-content-center">
      <span>
        {prefix}
        {formattedValue}
        {suffix}
      </span>
    </div>
  );
};
