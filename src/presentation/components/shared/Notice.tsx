import React from "react";

import { parse, format } from "date-fns";
interface NoticeProps {
  createdBy: string;
  createdAt: string | Date;
  editedAt: string | Date;
  editedBy: string;
}

const Notice: React.FC<NoticeProps> = ({ createdBy, createdAt, editedAt, editedBy }) => {
  // const formatDate = (date: string | Date) => {
  //     return date ? format(new Date(date), "hh:mm a dd/MM/yyyy") : "N/A";
  // };
  function formatDate(isoString: Date | string) {
    if (!isoString) return "N/A";

    // Separar fecha y hora, ignorando el offset
    const [datePart, timePart] = isoString.toString().split("T");
    const timeWithoutOffset = timePart.split(/[+-]/)[0]; // elimina +02:00 o -05:00

    // Parsear con date-fns
    const d = parse(`${datePart} ${timeWithoutOffset}`, "yyyy-MM-dd HH:mm:ss", new Date());

    // Formatear como "yyyy-MM-dd HH:mm:ss"
    return format(d, "HH:mm dd-MM-yyyy");
  }

  return (
    <div className="notice d-flex bg-light-primary rounded border-primary border border-dashed p-6 m-6">
      <div className="d-flex flex-stack flex-grow-1">
        <div className="fw-bold d-flex gap-6">
          <div>
            <label>Creada por:</label>
            <span className="ms-2">{createdBy}</span>
          </div>
          <div>
            <label>Fecha de creación:</label>
            <span className="ms-2">{formatDate(createdAt)}</span>
          </div>
          <div>
            <label>Fecha editado:</label>
            <span className="ms-2">{formatDate(editedAt)}</span>
          </div>
        </div>
        <div>
          <label>Editado por:</label>
          <span className="ms-2">{editedBy}</span>
        </div>
      </div>
    </div>
    // </div>
  );
};

export default Notice;
