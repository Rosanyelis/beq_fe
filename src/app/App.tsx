import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { I18nProvider } from "../_metronic/i18n/i18nProvider";
import { LayoutProvider, LayoutSplashScreen } from "../_metronic/layout/core";
import { MasterInit } from "../_metronic/layout/MasterInit";
import { Toaster } from "sonner";
import { AuthInit } from "../presentation/components/auth/AuthInit";
import { SonnerNotificationService } from "../infraestructure/services/sonnerNotificationService";
import { SwalAlertService } from "../infraestructure/services/swalAlertService";
import { AlertProvider } from "../presentation/context/shared/AlertProvider";
import '@fortawesome/fontawesome-free/css/all.min.css';
const App = () => {
  return (
    <Suspense fallback={<LayoutSplashScreen />}>
      <I18nProvider>
        <LayoutProvider>
          <AlertProvider
            notificationService={new SonnerNotificationService()}
            alertService={new SwalAlertService()}
          >
            <AuthInit>
              <Outlet />
              <MasterInit />
              <Toaster position="top-right" richColors />
            </AuthInit>
          </AlertProvider>
        </LayoutProvider>
      </I18nProvider>
    </Suspense>
  );
};

export { App };
