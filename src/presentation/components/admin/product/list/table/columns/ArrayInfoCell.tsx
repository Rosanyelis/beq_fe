import { FC } from "react";

type ItemWithName = {
  id: string | number;
  name: string;
};

type Props = {
  items: (string | number | ItemWithName)[] | null | undefined;
  maxItems?: number;
};

export const ArrayInfoCell: FC<Props> = ({ items, maxItems = 2 }) => {
  if (!items || !Array.isArray(items) || items.length === 0) {
    return (
      <div className="d-flex align-items-center justify-content-center">
        <span className="text-muted">-</span>
      </div>
    );
  }

  const displayItems = items.slice(0, maxItems);
  const remainingCount = items.length - maxItems;

  // Función para extraer el valor a mostrar
  const getDisplayValue = (item: string | number | ItemWithName): string => {
    // Si es un objeto con name, usar el name
    if (typeof item === "object" && item !== null && "name" in item) {
      return item.name;
    }
    // Si es string o number, devolverlo directamente
    return String(item);
  };

  // Función para obtener la key única
  const getItemKey = (item: string | number | ItemWithName, index: number): string | number => {
    if (typeof item === "object" && item !== null && "id" in item) {
      return item.id;
    }
    return index;
  };

  return (
    <div className="d-flex align-items-center justify-content-center flex-wrap gap-1">
      {displayItems.map((item, index) => (
        <span key={getItemKey(item, index)} className="badge badge-light-primary fs-7">
          {getDisplayValue(item)}
        </span>
      ))}
      {remainingCount > 0 && (
        <span className="badge badge-light-info fs-7">
          +{remainingCount} más
        </span>
      )}
    </div>
  );
};
