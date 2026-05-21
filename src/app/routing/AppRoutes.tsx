/**
 * High level router.
 *
 * Note: It's recommended to compose related routes in internal router
 * components (e.g: `src/app/modules/Auth/pages/AuthPage`, `src/app/BasePage`).
 */

import { FC, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { App } from "../App";
import { useAuth } from "../components/auth";

const PrivateRoutes = lazy(() => import("./PrivateRoutes"));
const ErrorsPage = lazy(() => import("../modules/errors/ErrorsPage"));
const AuthPage = lazy(() => import("../components/auth/AuthPage"));
const AuthCallback = lazy(() => import("../../presentation/components/auth/OneLogin/AuthCallback"));
const Logout = lazy(() => import("../components/auth/Logout"));

/**
 * Base URL of the website.
 *
 * @see https://facebook.github.io/create-react-app/docs/using-the-public-folder
 */
const { BASE_URL } = import.meta.env;

const AppRoutes: FC = () => {
  const { currentUser } = useAuth();
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <BrowserRouter basename={BASE_URL}>
        <Routes>
          <Route element={<App />}>
            <Route path="error/*" element={<ErrorsPage />} />
            <Route path="logout" element={<Logout />} />

            {currentUser ? (
              <>
                <Route path="/*" element={<PrivateRoutes />} />
                <Route index element={<Navigate to="/inicio" />} />
                
              </>
            ) : (
              <>

                <Route path="auth/*" element={<AuthPage />} />
                <Route path="/Security/Callback" element={<AuthCallback />} />
                <Route path="*" element={<Navigate to="/auth" />} />
              </>
            )}
          </Route>
        </Routes>
      </BrowserRouter>
    </Suspense>
  );
};

export { AppRoutes };
