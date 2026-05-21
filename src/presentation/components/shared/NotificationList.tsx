import React, { useState, FC } from "react";

// Tipo de notificación
export interface Notification {
  id: string;
  title: string;
  message: string;
  date: Date;
  read: boolean;
}

interface NotificationListProps {
  notifications: Notification[];
  pageSize?: number;
}

export const NotificationList: FC<NotificationListProps> = ({
  notifications,
  pageSize = 5,
}) => {
  const [currentPage, setCurrentPage] = useState<number>(1);

  const totalPages = Math.ceil(notifications.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const currentItems = notifications.slice(startIndex, startIndex + pageSize);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div>
      {/* Lista */}
      {currentItems.length === 0 ? (
        <p className="text-muted">No hay notificaciones</p>
      ) : (
        <ul className="list-group">
          {currentItems.map((n) => (
            <li
              key={n.id}
              className={`list-group-item ${n.read ? "bg-light" : "fw-bold"}`}
            >
              <div className="d-flex justify-content-between">
                <div>
                  <div>{n.title}</div>
                  <small className="text-muted">{n.message}</small>
                </div>
                <small className="text-muted">
                  {n.date.toLocaleDateString()}
                </small>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Paginación */}
      {totalPages > 1 && (
        <nav className="mt-3">
          <ul className="pagination justify-content-center mb-0">
            {Array.from({ length: totalPages }, (_, i) => (
              <li
                key={i + 1}
                className={`page-item ${
                  currentPage === i + 1 ? "active" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => handlePageChange(i + 1)}
                >
                  {i + 1}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
};
