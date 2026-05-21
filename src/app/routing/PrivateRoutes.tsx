import { FC, lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import TopBarProgress from "react-topbar-progress-indicator";
import Swal from "sweetalert2";
import { getCSSVariableValue } from "../../_metronic/assets/ts/_utils";
import { WithChildren } from "../../_metronic/helpers";
import { MasterLayout } from "../../_metronic/layout/MasterLayout";
import { ThemeModeProvider } from "../../_metronic/partials";
import { ListLoading } from "../../presentation/components/shared/ListLoading";
import { useMenuItems } from "../../presentation/hooks/shared/useMenuItems";
import { IncioWrapper } from "../pages/inicio/IncioWrapper";
import { ProfileUserWrapper } from "../pages/profile/ProfileUser";
import FundPage from "../components/finance/FundPage";
import DebtPage from "../components/finance/DebtPage";

// security
const UsersPage = lazy(() => import("../../app/components/security/UsersPage"));
const RolesPage = lazy(() => import("../../app/components/security/RolesPage"));
const ProfilePage = lazy(() => import("../../app/components/security/ProfilePage"));

// admin
const ClientPage = lazy(() => import("../components/admin/ClientPage"));
const ServicePage = lazy(() => import("../components/admin/ServicePage"));
const ServiceSheetPage = lazy(() => import("../components/admin/ServiceSheetPage"));
const EquipmentPage = lazy(() => import("../components/admin/EquipmentPage"));
const ProductsPage = lazy(() => import("../components/admin/ProductsPage"));
const InventoryPage = lazy(() => import("../components/admin/InventoryPage"));
const SupplierPage = lazy(() => import("../components/admin/SupplierPage"));
const VariableUniferePage = lazy(() => import("../components/admin/VariableUniferePage"));
const ChatPage = lazy(() => import("../components/admin/ChatPage"));

// finance
const FinancePage = lazy(() => import("../components/finance/FinancePage"));
const TransactionPage = lazy(() => import("../components/finance/TransactionPage"));

// reports
const ReportsPage = lazy(() => import("../components/reports/ReportsPage"));
const PrivateRoutes = () => {
  const location = useLocation();
  const { data, isLoading, error } = useMenuItems();

  if (isLoading) return <ListLoading itemName="" />;
  if (error) return <Navigate to="/error/404" />;

  const flattenRoutesRecursively = (menuItems: any[], excludeParent: boolean = true): string[] => {
    let routes: Set<string> = new Set();

    menuItems.forEach((item) => {
      if (!item.Children || item.Children.length === 0) {
        routes.add(item.Route);
      }

      if (excludeParent) {
        if (item.Children?.length) {
          routes = new Set([...routes, ...flattenRoutesRecursively(item.Children, false)]);
        }
      } else {
        routes.add(item.Route);

        if (item.Children?.length) {
          routes = new Set([...routes, ...flattenRoutesRecursively(item.Children, false)]);
        }
      }
    });

    return Array.from(routes);
  };

  const normalizeRoute = (route: string): string => {
    return route.replace(/(:\w+)/g, ":id");
  };

  const isRouteAllowed = (allowedRoutes: string[], currentPath: string): boolean => {
    const normalizedAllowedRoutes = allowedRoutes.map(normalizeRoute);

    return normalizedAllowedRoutes.some((route) => {
      const regex = new RegExp(`^${route.replace(/:\w+/g, "\\w+")}$`);
      return regex.test(currentPath);
    });
  };

  const menuItems = Array.isArray(data) ? data : data.menuItems || [];
  const allowedRoutes = flattenRoutesRecursively(menuItems);
  const excludedRoutes = [
    "/perfil",
    "/Security/Callback", 
    "/seguridad/Usuarios",
    "/seguridad/usuarios/nuevo-usuario",
    "/seguridad/usuarios/editar/:id",
    "/admin/clientes",
    "/admin/clientes/nuevo-cliente",
    "/admin/clientes/editar/:id",
    "/admin/servicios",
    "/admin/servicios/nuevo-servicio",
    "/admin/servicios/editar/:id",
    "/admin/equipos",
    "/admin/equipos/nuevo-equipo",
    "/admin/equipos/editar/:id",
    "/admin/productos",
    "/admin/productos/nuevo-producto",
    "/admin/productos/editar/:id",
    "/admin/inventarios",
    "/admin/inventarios/nuevo-inventario",
    "/admin/inventarios/editar/:id",
    "/admin/proveedores",
    "/admin/proveedores/nuevo-proveedor",
    "/admin/proveedores/editar/:id",
    "/admin/variables-unifere",
    "/admin/variables-unifere/nuevo-variable-unifere",
    "/admin/variables-unifere/editar/:id",
    "/admin/hojas-servicio",
    "/admin/hojas-servicio/nueva",
    "/admin/hojas-servicio/editar/:id",
    "/admin/chat",
    "/admin/finanzas",
    "/admin/finanzas/transacciones",
    "/admin/finanzas/transacciones/nueva-transaccion",
    "/admin/finanzas/transacciones/editar/:id",
    "/admin/finanzas/fondos",
    "/admin/finanzas/fondos/nuevo-fondo",
    "/admin/finanzas/fondos/editar/:id",
    "/admin/finanzas/deudas",
    "/admin/finanzas/deudas/nueva-deuda",
    "/admin/finanzas/deudas/editar/:id",
    "/admin/reportes",
    "/admin/reportes/financiero",
    "/admin/reportes/ventas",
    "/admin/reportes/productos",
    "/admin/reportes/servicios",
    "/admin/reportes/clientes",
    "/admin/reportes/inventario",
  ];

  const isExcludedRoute = (pathname: string) => {
    return excludedRoutes.some((route) => {
      if (route.includes(":")) {
        const regex = new RegExp("^" + route.replace(/:\w+/g, "[^/]+") + "$");
        return regex.test(pathname);
      }
      return route === pathname;
    });
  };

  const shouldRedirect =
    (location.pathname === "/" || location.pathname === "/inicio") && !allowedRoutes.includes("/inicio");

  if (shouldRedirect || (!isExcludedRoute(location.pathname) && !isRouteAllowed(allowedRoutes, location.pathname))) {
    if (!allowedRoutes.includes(location.pathname) && location.pathname !== "/inicio") {
      Swal.fire({
        title: "Acceso Denegado",
        text: "No tienes acceso a esta página.",
        icon: "warning",
        confirmButtonText: "Aceptar",
      }).then(() => {
        const firstAccessibleRoute = allowedRoutes.find((route) => !isExcludedRoute(route));
        if (firstAccessibleRoute) {
          window.location.href = firstAccessibleRoute;
        }
      });
    } else {
      const firstAccessibleRoute = allowedRoutes.find((route) => !isExcludedRoute(route));
      if (firstAccessibleRoute) {
        return <Navigate to={firstAccessibleRoute} replace />;
      }
    }
  }

  return (
    <ThemeModeProvider>
      <Routes>
        <Route element={<MasterLayout />}>
          <Route path="inicio" element={<IncioWrapper />} />
          <Route path="perfil" element={<ProfileUserWrapper />} />

          <Route
            path="seguridad/*"
            element={
              <SuspensedView>
                <UsersPage />
                <ProfilePage />
                <RolesPage />
              </SuspensedView>
            }
          />
          <Route
            path="admin/*"
            element={
              <SuspensedView>
                <ServicePage />
                <ClientPage />
                <ServiceSheetPage />
                <EquipmentPage />
                <ProductsPage />
                <InventoryPage />
                <SupplierPage />
                <VariableUniferePage />
                <TransactionPage />
                <FundPage />
                <DebtPage />
                <FinancePage />
                <ReportsPage />
                {/* <ChatPage /> */}
              </SuspensedView>
            }
          />

          <Route path="*" element={<Navigate to="/error/404" />} />
        </Route>
      </Routes>
    </ThemeModeProvider>
  );
};

const SuspensedView: FC<WithChildren> = ({ children }) => {
  const baseColor = getCSSVariableValue("--bs-primary");
  TopBarProgress.config({
    barColors: {
      "0": baseColor,
    },
    barThickness: 1,
    shadowBlur: 5,
  });
  return <Suspense fallback={<TopBarProgress />}>{children}</Suspense>;
};

export default PrivateRoutes;
