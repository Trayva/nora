// import { useRoutes, Navigate } from "react-router-dom";
// import { useAuth } from "../contexts/AuthContext";

// // Layouts
// import AppIndex from "../layouts/AppIndex";
// import AuthLayout from "../layouts/AuthLayout";
// import AdminLayout from "../pages/admin/AdminLayout";

// // Auth Pages
// import Login from "../pages/auth/Login";
// import Register from "../pages/auth/Register";
// import VerifyOtp from "../pages/auth/VerifyOtp";
// import ForgotPassword from "../pages/auth/ForgotPassword";

// // App Pages
// import Dashboard from "../pages/app/Dashboard";
// import Profile from "../pages/app/Profile";
// import Settings from "../pages/app/Settings";
// import Wallet from "../pages/app/Finance/Wallet";

// // Other Pages
// import Landing from "../pages/website/Landing";
// import NotFound from "../pages/NotFound";
// import KioskHome from "../pages/kiosk/KioskHome";
// import PurchaseKiosk from "../pages/kiosk/PurchaseKiosk";
// import Invoices from "../pages/incoices/Invoices";
// import Business from "../pages/app/Business";
// import ConceptPage from "../pages/app/Business/ConceptPage";
// import OperatorHome from "../pages/app/Operator/OperatorHome";
// import OperatorCartPage from "../pages/app/Operator/OperatorCart";
// import SupplierHome from "../pages/app/Supplier/SupplierHome";
// import ShopPage from "../pages/website/ShopPage";
// import ShopCheckoutPage from "../pages/website/ShopCheckoutPage";
// import ShopOrderPage from "../pages/website/ShopOrderPage";

// // Shop Pages (public)
// // import ShopPage from "../pages/shop/ShopPage";
// // import ShopCheckoutPage from "../pages/shop/ShopCheckoutPage";

// // Protected Route - must be logged in
// function ProtectedRoute({ children }) {
//   const { user, loading } = useAuth();
//   if (loading) {
//     return (
//       <div className="page_wrapper">
//         <div className="page_loader">
//           <div className="page_loader_spinner" />
//         </div>
//       </div>
//     );
//   }
//   if (!user) return <Navigate to="/auth/login" replace />;
//   return children;
// }

// // Guest Route - redirect to app if already logged in
// function GuestRoute({ children }) {
//   const { user, loading } = useAuth();
//   if (loading) {
//     return (
//       <div className="page_wrapper">
//         <div className="page_loader">
//           <div className="page_loader_spinner" />
//         </div>
//       </div>
//     );
//   }
//   if (user) return <Navigate to="/app" replace />;
//   return children;
// }

// export default function Routes() {
//   const routes = useRoutes([
//     // Landing page (public)
//     { path: "/", element: <Landing /> },

//     // ── Shop (public, no auth required) ──────────────────────
//     { path: "/shop", element: <ShopPage /> },
//     { path: "/shop/order", element: <ShopOrderPage /> },
//     { path: "/shop/checkout", element: <ShopCheckoutPage /> },

//     // Guest only routes
//     {
//       path: "/auth",
//       element: (
//         <GuestRoute>
//           <AuthLayout />
//         </GuestRoute>
//       ),
//       children: [
//         { index: true, element: <Navigate to="/auth/login" replace /> },
//         { path: "login", element: <Login /> },
//         { path: "register", element: <Register /> },
//         { path: "verify-otp", element: <VerifyOtp /> },
//       ],
//     },

//     // Public auth routes
//     {
//       path: "/auth",
//       element: <AuthLayout />,
//       children: [{ path: "forgot-password", element: <ForgotPassword /> }],
//     },

//     // App routes (protected)
//     {
//       path: "/app",
//       element: (
//         <ProtectedRoute>
//           <AppIndex />
//         </ProtectedRoute>
//       ),
//       children: [
//         { index: true, element: <Dashboard /> },
//         { path: "dashboard", element: <Dashboard /> },
//         { path: "profile", element: <Profile /> },
//         { path: "settings", element: <Settings /> },
//         { path: "finance", element: <Wallet /> },
//         { path: "kiosk-home", element: <KioskHome /> },
//         { path: "purchase-kiosk", element: <PurchaseKiosk /> },
//         { path: "invoices", element: <Invoices /> },
//         { path: "business", element: <Business /> },
//         { path: "supplier", element: <SupplierHome /> },
//         { path: "business/concept/:id", element: <ConceptPage /> },
//         { path: "operator", element: <OperatorHome /> },
//         { path: "operator/kiosk/:kioskId", element: <OperatorCartPage /> },
//       ],
//     },

//     // Admin route (protected, own layout)
//     {
//       path: "/app/admin",
//       element: (
//         <ProtectedRoute>
//           <AdminLayout />
//         </ProtectedRoute>
//       ),
//     },

//     // 404
//     { path: "*", element: <NotFound /> },
//   ]);

//   return routes;
// }
import { useRoutes, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

// Layouts
import AppIndex from "../layouts/AppIndex";
import AuthLayout from "../layouts/AuthLayout";
import AdminLayout from "../pages/admin/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import LandingLayout from "../layouts/LandingLayout";

// Auth Pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import VerifyOtp from "../pages/auth/VerifyOtp";
import ForgotPassword from "../pages/auth/ForgotPassword";

// App Pages
import Dashboard from "../pages/app/Dashboard";
import Profile from "../pages/app/Profile";
import Settings from "../pages/app/Settings";
import Wallet from "../pages/app/Finance/Wallet";

// Other Pages
import Landing from "../pages/website/Landing";
import NotFound from "../pages/NotFound";
import KioskHome from "../pages/kiosk/KioskHome";
import PurchaseKiosk from "../pages/kiosk/PurchaseKiosk";
import CreateBrandOutlet from "../pages/kiosk/CreateBrandOutlet";
import Invoices from "../pages/incoices/Invoices";
import Business from "../pages/app/Business";
import ConceptPage from "../pages/app/Business/ConceptPage";
import OperatorHome from "../pages/app/Operator/OperatorHome";
import OperatorKioskPage from "../pages/app/Operator/OperatorKiosk";
import SupplierHome from "../pages/app/Supplier/SupplierHome";
import RiderHome from "../pages/app/Rider/RiderHome";
import ShopPage from "../pages/website/ShopPage";
import ShopCheckoutPage from "../pages/website/ShopCheckoutPage";
import ShopOrderPage from "../pages/website/ShopOrderPage";
import KioskDeviceSetup from "../pages/website/KioskDeviceSetup";
import PrivacyPolicy from "../pages/website/PrivacyPolicy";
import TermsOfService from "../pages/website/TermsOfService";
import DeleteAccount from "../pages/website/DeleteAccount";
import AcceptableUsePolicy from "../pages/website/AcceptableUsePolicy";
import DataProcessingAddendum from "../pages/website/DataProcessingAddendum";
import { getDefaultRoute } from "../utils/AuthHelpers";
import AggregatorPage from "../pages/app/Aggregator/AggregatorPage";
import NotificationBell from "../components/Notifications/NotificationBell";
import NotificationsPage from "../pages/app/Notifications";
import UserTickets from "../pages/app/support/UserTickets";
import TicketDetail from "../pages/app/support/TicketDetail";
import AdminTickets from "../pages/admin/Support/AdminTickets";
import AdminTicketDetail from "../pages/admin/Support/AdminTicketDetail";
import AdminInventory from "../pages/admin/inventory/AdminInventory";

import { PageSkeleton } from "../components/SkeletonTemplates";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading)
    return (
      <div className="page_wrapper">
        <PageSkeleton />
      </div>
    );
  if (!user) {
    const targetUrl = location.pathname + location.search;
    return <Navigate to={`/auth/login?cbUrl=${encodeURIComponent(targetUrl)}`} replace />;
  }
  return children;
}

function GuestRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const isAddingAccount = searchParams.get("addAccount") === "true";
  const cbUrl = searchParams.get("cbUrl");

  if (loading)
    return (
      <div className="page_wrapper">
        <PageSkeleton />
      </div>
    );
  // Allow a logged-in user through if they're explicitly adding a new account
  if (user && !isAddingAccount) {
    return <Navigate to={cbUrl || getDefaultRoute(user)} replace />;
  }
  return children;
}

function RoleRedirect() {
  const { user } = useAuth();
  return <Navigate to={getDefaultRoute(user)} replace />;
}

export default function Routes() {
  const routes = useRoutes([
    // ── Landing (with Header) ────────────────────────────────
    {
      element: <LandingLayout />,
      children: [
        { path: "/", element: <Landing /> },
        { path: "/legal/privacy-policy", element: <PrivacyPolicy /> },
        { path: "/legal/terms", element: <TermsOfService /> },
        { path: "/legal/aup", element: <AcceptableUsePolicy /> },
        { path: "/legal/dpa", element: <DataProcessingAddendum /> },
        { path: "/legal/delete-account", element: <DeleteAccount /> },
      ],
    },

    // ── Shop (standalone — own header, no landing Header) ────
    { path: "/shop", element: <ShopPage /> },
    { path: "/shop/checkout", element: <ShopCheckoutPage /> },
    { path: "/shop/order", element: <ShopOrderPage /> },
    { path: "/shop/setup", element: <KioskDeviceSetup /> },
    { path: "/setup/device", element: <KioskDeviceSetup /> },

    // Guest only routes
    {
      path: "/auth",
      element: (
        <GuestRoute>
          <AuthLayout />
        </GuestRoute>
      ),
      children: [
        { index: true, element: <Navigate to="/auth/login" replace /> },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        { path: "verify-otp", element: <VerifyOtp /> },
      ],
    },

    // Public auth routes
    {
      path: "/auth",
      element: <AuthLayout />,
      children: [{ path: "forgot-password", element: <ForgotPassword /> }],
    },

    // App routes (protected)
    {
      path: "/app",
      element: (
        <ProtectedRoute>
          {/* <div className="desktop-notification" style={{ position: "fixed", top: 20, right: 20, zIndex: 10, }}>
            <NotificationBell />
          </div> */}
          <AppIndex />
        </ProtectedRoute>
      ),
      children: [
        { index: true, element: <RoleRedirect /> },
        { path: "dashboard", element: <Dashboard /> },
        { path: "profile", element: <Profile /> },
        { path: "settings", element: <Settings /> },
        { path: "finance", element: <Wallet /> },
        { path: "kiosk-home", element: <KioskHome /> },
        { path: "purchase-kiosk", element: <PurchaseKiosk /> },
        { path: "create-outlet", element: <CreateBrandOutlet /> },
        { path: "invoices", element: <Invoices /> },
        { path: "business", element: <Business /> },
        { path: "supplier", element: <SupplierHome /> },
        { path: "business/concept/:id", element: <ConceptPage /> },
        { path: "operator", element: <OperatorHome /> },
        { path: "operator/kiosk/:kioskId", element: <OperatorKioskPage /> },
        { path: "rider", element: <RiderHome /> },
        { path: "aggregator", element: <AggregatorPage /> },
        { path: "notifications", element: <NotificationsPage /> },
        { path: "support", element: <UserTickets /> },
        { path: "support/:id", element: <TicketDetail /> },
      ],
    },

    // Admin route
    {
      path: "/app/admin",
      element: (
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      ),
      children: [
        { index: true, element: <AdminDashboard /> },
        { path: "support", element: <AdminTickets /> },
        { path: "support/:id", element: <AdminTicketDetail /> },
        { path: "inventory", element: <AdminInventory /> },
      ]
    },

    // 404
    { path: "*", element: <NotFound /> },
  ]);

  return routes;
}
