import { FC, useState } from "react";
import { KTIcon } from "../../../helpers";
import { formatearFecha } from "../../../../../utils/formatDateHour";
export interface Notification {
  id: number;
  message: string;
  title: string;
  created_at: string;
  is_read: boolean;
}
export interface NotificationResponse {
  data: Notification[];
  totalCount: number;
  page: number;
  pageSize: number;
  forReading: number;
}

export interface ActivityDrawerNotificationsProps {
  show: boolean;
  setShow: (show: boolean) => void;
  pageSize?: number;
  notifications: NotificationResponse;
  loading: boolean;
  handleSearch: (pageNumber: number) => void;
}

const ActivityDrawerNotifications: FC<ActivityDrawerNotificationsProps> = ({
  show,
  setShow,
  pageSize = 5,
  notifications,
  loading,
  handleSearch,
}) => {
  const totalPages = Math.ceil(notifications.totalCount / pageSize);
  console.log(notifications,totalPages, "notifications");
  return (
    <div style={{ width: "430px" }}>
      <div className="card shadow-none rounded-0">
        {/* HEADER */}
        <div className="card-header">
          <h3 className="card-title fw-bolder text-gray-900">Notificaciones</h3>
          <div className="card-toolbar">
            <button type="button" className="btn btn-sm btn-icon" onClick={() => setShow(false)}>
              <KTIcon iconName="cross" className="fs-1" />
            </button>
          </div>
        </div>

        {/* BODY */}
        <div className="card-body position-relative overflow-y-auto p-3" style={{ height: "300px" }}>
          <div className="position-relative ">
            {loading ? (
              <p>Cargando...</p>
            ) : (
              <div className="timeline">
                { notifications?.data?.length > 0 && notifications?.data.map((n) => (
                  <div key={n.id} className={`timeline-item mb-5 p-2  ${n.is_read ? 'bg-gray-100' : 'bg-light-primary'}`}>
                    <div className="timeline-badge">
                      <KTIcon iconName="notification" className="fs-2" />
                    </div>
                    <div className="timeline-content fw-bold text-gray-600 ps-3 ">
                      <div>{n.title}</div>
                      <small>{n.message}</small>
                      <div className=" fw-bold text-gray-800 mt-2">{formatearFecha(n.created_at)}</div>
                    </div>
                  </div>
                ))}
                {notifications?.data && notifications?.data?.length === 0 && !loading && (
                  <p className="text-center text-muted">No hay notificaciones</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* FOOTER - Paginación */}
        <div className="card-footer py-5 text-center">
          {totalPages > 1 && (
            <div className="d-flex justify-content-center gap-2">
              <button
                className="btn btn-sm btn-light"
                disabled={notifications.page === 1}
                onClick={() => handleSearch(notifications.page - 1)}
              >
                Anterior
              </button>
              <span className="align-self-center">
                {notifications.page} / {totalPages}
              </span>
              <button
                className="btn btn-sm btn-light"
                disabled={notifications.page === totalPages}
                onClick={() => handleSearch(notifications.page + 1)}
              >
                Siguiente
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export { ActivityDrawerNotifications };
