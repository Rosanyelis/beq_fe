import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { AuthLayout } from "./AuthLayout";

// Lazy-loaded components
const Login = lazy(() => import("../../../presentation/components/auth/Login"));
const Registration = lazy(
  () => import("../../../presentation/components/auth/Registration"),
);
const ForgotPassword = lazy(
  () => import("../../../presentation/components/auth/ForgotPassword"),
);
const ConfigPassword = lazy(
  () => import("../../../presentation/components/auth/ConfigPassword"),
);

const AuthPage = () => (
  <Suspense fallback={<div>Cargando...</div>}>
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="registration" element={<Registration />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="config-password" element={<ConfigPassword />} />
        <Route index element={<Login />} />
      </Route>
    </Routes>
  </Suspense>
);

export default AuthPage;
