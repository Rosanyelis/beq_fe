import clsx from "clsx";
import { FC, useState } from "react";
import { flexRender, Row } from "@tanstack/react-table";
import { IListItem } from "../../../../../../../domain/models/admin/product/ModuleModel";
import { ProductSummaryModal } from "../../components/ProductSummaryModal";

type Props = {
  row: Row<IListItem>;
};

const CustomRow: FC<Props> = ({ row }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<IListItem | null>(null);

  const handleRowClick = (e: React.MouseEvent, cellId: string) => {
    const isActionOrCheckbox = cellId === "actions" || cellId === "selection";
    if (isActionOrCheckbox) {
      return;
    }
    
    // Evitar abrir modal si se hace click en un link o botón dentro de la celda
    const target = e.target as HTMLElement;
    if (target.tagName === "A" || target.tagName === "BUTTON" || target.closest("a") || target.closest("button")) {
      return;
    }

    setSelectedProduct(row.original);
    setShowModal(true);
  };

  return (
    <>
      <tr className="cursor-pointer">
        {row.getVisibleCells().map((cell) => {
          const isActionOrCheckbox = cell.column.id === "actions" || cell.column.id === "selection";

          return (
            <td
              key={cell.id}
              className={clsx({
                "cursor-pointer": !isActionOrCheckbox,
              })}
              onClick={(e) => !isActionOrCheckbox && handleRowClick(e, cell.column.id)}
            >
              {flexRender(cell.column.columnDef.cell, cell.getContext())}
            </td>
          );
        })}
      </tr>

      {selectedProduct && (
        <ProductSummaryModal
          show={showModal}
          setShow={setShowModal}
          product={selectedProduct}
        />
      )}
    </>
  );
};

export { CustomRow };
