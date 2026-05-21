import clsx from "clsx";
import { useEffect, useState } from "react";
import { KTIcon, toAbsoluteUrl } from "../../../helpers";
import { HeaderUserMenu, useThemeMode } from "../../../partials";
import { useLayout } from "../../core";
import { useAuth } from "../../../../presentation/context/auth/AuthContext";
import {
  ActivityDrawerNotifications,
  NotificationResponse,
} from "../../../partials/layout/activity-drawer-notifications/ActivityDrawerNotifications";
import { markAsReadNotificationRepository } from "../../../../infraestructure/repositories/notifications.ts/notifications";

const apiUrl = import.meta.env.VITE_APP_API_URL;

const itemClass = "ms-1 ms-md-4";
const btnClass = "btn btn-icon btn-custom btn-icon-muted btn-active-light btn-active-color-primary w-35px h-35px";
const userAvatarClass = "symbol-35px";
const btnIconClass = "fs-2";

const Navbar = () => {
  const { config } = useLayout();
  const { currentUser, logout } = useAuth();
  const { mode, updateMode } = useThemeMode();

  const [loading, setLoading] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<NotificationResponse>({
    data: [],
    totalCount: 0,
    page: 1,
    pageSize: 30,
    forReading: 0,
  });

  const toggleTheme = () => {
    const newMode = mode === "dark" ? "light" : "dark";
    updateMode(newMode);
  };

  // 🧩 SSE Connection
  useEffect(() => {
    const userId = currentUser?.UserId;
    if (!userId) return;

    console.log("🔗 Iniciando conexión SSE para usuario:", userId);

    const token = localStorage.getItem("kt-auth-react-v");
    const tokenData = JSON.parse(token || "{}");
    const jwt = tokenData?.Jwt;

    if (!jwt) {
      console.warn("⚠️ Token JWT no encontrado, abortando SSE.");
      return;
    }

    let isCancelled = false;
    let reconnectTimeout: NodeJS.Timeout;
    const controller = new AbortController();

    const connectSSE = async () => {
      try {
        const response = await fetch(
          `${apiUrl}/notification/sse?page=${notifications.page}&pageSize=${notifications.pageSize}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${jwt}`,
              Accept: "text/event-stream",
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) throw new Error("Error al conectar con SSE");

        const reader = response.body?.getReader();
        const decoder = new TextDecoder("utf-8");
        let buffer = "";

        while (reader && !isCancelled) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const parts = buffer.split("\n\n");
          buffer = parts.pop() || "";

          for (const part of parts) {
            const lines = part.split("\n");
            const eventLine = lines.find((l) => l.startsWith("event: "));
            const dataLine = lines.find((l) => l.startsWith("data: "));

            if (!dataLine) continue;

            const eventType = eventLine ? eventLine.replace("event: ", "").trim() : "message";
            const jsonString = dataLine.replace("data: ", "");

            if (eventType === "ping") continue;

            try {
              const payload = JSON.parse(jsonString);

              if (eventType === "error") {
                console.error("❌ Error SSE:", payload);
                continue;
              }

              // if (!Array.isArray(payload)) {
              //   console.log("✅ SSE conectado:", payload);
              //   continue;
              // }

              const newData: any = payload;
              setNotifications((prev) => {
                return {
                  ...prev,
                  data: newData.data,
                  totalCount: newData.totalCount,
                  forReading: newData.forReading,
                };
              });

              setUnreadNotifications(newData?.forReading || 0);
            } catch (err) {
              console.error("⚠️ Error parseando SSE:", err, jsonString);
            }
          }
        }
      } catch (err) {
        if (!isCancelled) {
          console.error("❌ Error SSE conexión:", err);
          reconnectTimeout = setTimeout(connectSSE, 5000);
        }
      }
    };

    // connectSSE();

    return () => {
      console.log("🧹 Cerrando conexión SSE");
      isCancelled = true;
      clearTimeout(reconnectTimeout);
      controller.abort();
    };
  }, [currentUser?.UserId,notifications.page]);

  const obtenerIdsNotificaciones = () => {
    const ids = notifications.data.map((n: any) => n.id);
    if (ids.length) markAsReadNotificationRepository(ids);
    setUnreadNotifications(0);
  };

  function handleSearch(pageNumber: number) {
    setNotifications((prev) => ({ ...prev, page: pageNumber }));
  }

  return (
    <div className="app-navbar flex-shrink-0">
      {/* 👤 Avatar del usuario */}
      <div className={clsx("app-navbar-item", itemClass)}>
        <div
          className={clsx("cursor-pointer symbol", userAvatarClass)}
          data-kt-menu-trigger="{default: 'click'}"
          data-kt-menu-attach="parent"
          data-kt-menu-placement="bottom-end"
        >
          {currentUser?.ImageUrl ? (
            <img src={toAbsoluteUrl(currentUser.ImageUrl)} alt={currentUser.FullName} />
          ) : (
            <div
              className="symbol-label bg-primary text-white fw-bold d-flex align-items-center justify-content-center user-select-none"
              style={{ fontSize: "14px" }}
            >
              {currentUser?.FullName
                ? currentUser.FullName.split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()
                : "U"}
            </div>
          )}
        </div>
        <HeaderUserMenu />
      </div>

      {/* 🔔 Notificaciones */}
      <div className={clsx("app-navbar-item position-relative", itemClass)}>
        <div
          className={btnClass}
          onClick={() => {
            setShowNotifications(!showNotifications);
            obtenerIdsNotificaciones();
          }}
        >
          <KTIcon iconName="notification" className={clsx(btnIconClass, "fs-2x")} />
          {unreadNotifications > 0 && (
            <span className="badge bg-danger position-absolute top-25 start-100 translate-middle rounded-pill">
              {unreadNotifications}
            </span>
          )}
        </div>

        {showNotifications && (
          <div
            className="position-absolute bg-white shadow-lg rounded p-3"
            style={{
              top: "100%",
              right: 0,
              width: "450px",
              zIndex: 1050,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <ActivityDrawerNotifications
              setShow={setShowNotifications}
              show={showNotifications}
              notifications={notifications}
              loading={loading}
              handleSearch={handleSearch}
              pageSize={notifications.pageSize}
            />
          </div>
        )}
      </div>

      {showNotifications && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{ zIndex: 1049 }}
          onClick={() => setShowNotifications(false)}
        />
      )}

      {/* ☀️ / 🌙 Cambiar tema */}
      <div className={clsx("app-navbar-item", itemClass)}>
        <div className={btnClass} onClick={toggleTheme}>
          <KTIcon iconName={mode === "dark" ? "sun" : "moon"} className={btnIconClass} />
        </div>
      </div>

      {/* 🚪 Logout */}
      <div className={clsx("app-navbar-item", itemClass)}>
        <div className={btnClass} onClick={logout}>
          <KTIcon iconName="exit-right" className={btnIconClass} />
        </div>
      </div>
    </div>
  );
};

export { Navbar };
