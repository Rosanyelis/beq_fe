import { FC } from "react";

type Props = {
  value: boolean | number | null | undefined;
  trueLabel?: string;
  falseLabel?: string;
};

export const BooleanInfoCell: FC<Props> = ({ 
  value, 
  trueLabel = "Sí",
  falseLabel = "No" 
}) => {
  if (value === null || value === undefined) {
    return (
      <div className="d-flex align-items-center justify-content-center">
        <span className="text-muted">-</span>
      </div>
    );
  }

  const boolValue = Boolean(value);

  return (
    <div className="d-flex align-items-center justify-content-center">
      <span className={boolValue ? "text-success" : "text-muted"}>
        {boolValue ? trueLabel : falseLabel}
      </span>
    </div>
  );
};
