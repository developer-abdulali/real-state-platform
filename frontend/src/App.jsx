import { useEffect } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import AdminLayout from "./components/admin/admin-layout";
import { ProtectRoute, PublicRoute } from "./components/common/protect-route";
import { ScrollToTop, ScrollToTopButton } from "./components/common/scroll-to-top";
import SellerLayout from "./components/seller/seller-layout";

import { useAuthContext } from "./context/authContext";

import AdminDashboard from "./pages/admin/admin-dashboard";
import AllInquiries from "./pages/admin/all-inquires";
import AllProperties from "./pages/admin/all-properties";
import AllUsers from "./pages/admin/all-users";
import SellerRequests from "./pages/admin/seller-requests";

import ForgotPassword from "./pages/auth/forgot-password";
import LoginUser from "./pages/auth/login-user";
import RegisterUser from "./pages/auth/register-user";
import ResetPassword from "./pages/auth/reset-pasword";
import VerifyEmail from "./pages/auth/verify-email";

import AddProperty from "./pages/seller/add-property";
import EditProperty from "./pages/seller/edit-property";
import MyProperties from "./pages/seller/my-properties";
import SellerDashboard from "./pages/seller/seller-dashboard";

import MyInquiries from "./pages/buyer/my-inquiries";
import ChatMessages from "./pages/shared/chat-messages";
import HomePage from "./pages/shared/home-page";
import Profile from "./pages/shared/profile";
import Properties from "./pages/shared/properties";
import PropertyDetails from "./pages/shared/property-details";
import Contact from "./pages/shared/contact";
import AllContact from "./pages/admin/all-contact";
import Wishlist from "./pages/buyer/wishlist";

// Seller Layout Wrapper
const SellerLayoutWrapper = () => {
  const { user } = useAuthContext();

  if (user?.role === "seller") {
    return <SellerLayout />;
  }

  return <Outlet />;
};

const App = () => {
  useEffect(() => {
    document.body.style.overflowX = "hidden";
    document.documentElement.style.overflowX = "hidden";

    return () => {
      document.body.style.overflowX = "";
      document.documentElement.style.overflowX = "";
    };
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <ScrollToTop />
      <ScrollToTopButton />

      <Routes>
        {/* Public Auth Routes */}
        <Route element={<PublicRoute />}>
          <Route path="/register" element={<RegisterUser />} />
          <Route path="/login" element={<LoginUser />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
        </Route>

        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/property/:id" element={<PropertyDetails />} />

        <Route
          element={<ProtectRoute allowedRoles={["buyer", "seller", "admin"]} />}
        >
          <Route element={<SellerLayoutWrapper />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/chat-messages" element={<ChatMessages />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/inquiries" element={<MyInquiries />} />
            <Route path="/wishlist" element={<Wishlist />} />
          </Route>

          {/* Seller Routes */}
          <Route element={<ProtectRoute allowedRoles={["seller"]} />}>
            <Route element={<SellerLayoutWrapper />}>
              <Route path="/dashboard" element={<SellerDashboard />} />
              <Route path="/seller-dashboard" element={<SellerDashboard />} />
              <Route path="/add-property" element={<AddProperty />} />
              <Route path="/my-properties" element={<MyProperties />} />
              <Route path="/edit-property/:id" element={<EditProperty />} />
            </Route>
          </Route>

          <Route element={<ProtectRoute allowedRoles={["admin"]} />}>
            {/* Admin Routes */}
            <Route element={<AdminLayout />}>
              <Route path="/admin-dashboard" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<AllUsers />} />
              <Route
                path="/admin/seller-requests"
                element={<SellerRequests />}
              />
              <Route path="/admin/properties" element={<AllProperties />} />
              <Route path="/admin/inquiries" element={<AllInquiries />} />
              <Route path="/admin/contacts" element={<AllContact />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
        {/* <Router path="*" element={<Navigate to="/" replace />} /> */}
      </Routes>
    </div>
  );
};

export default App;
