import { Route, Routes } from "react-router-dom";
import AdminLayout from "./components/admin-layout";
import AdminDashboard from "./pages/admin/admin-dashboard";
import ForgotPassword from "./pages/auth/forgot-password";
import LoginUser from "./pages/auth/login-user";
import RegisterUser from "./pages/auth/register-user";
import ResetPassword from "./pages/auth/reset-pasword";
import VerifyEmail from "./pages/auth/verify-email";
import HomePage from "./pages/shared/home-page";
import Profile from "./pages/shared/profile";
import Properties from "./pages/shared/properties";
import PropertyDetails from "./pages/shared/property-details";
import AllUsers from "./pages/admin/all-users";
import SellerRequests from "./pages/admin/seller-requests";
import AllProperties from "./pages/admin/all-properties";
import AllInquiries from "./pages/admin/all-inquires";
import Contact from "./pages/admin/contact";
import SellerLayout from "./components/seller-layout";
import SellerDashboard from "./pages/seller/seller-dashboard";
import AddProperty from "./pages/seller/add-property";

const App = () => {
  return (
    <Routes>
      <Route path="/register" element={<RegisterUser />} />
      <Route path="/login" element={<LoginUser />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />

      <Route path="/profile" element={<Profile />} />

      <Route path="/" element={<HomePage />} />
      <Route path="/properties" element={<Properties />} />
      <Route path="/property/:id" element={<PropertyDetails />} />

      <Route element={<AdminLayout />}>
        k
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AllUsers />} />
        <Route path="/admin/seller-requests" element={<SellerRequests />} />
        <Route path="/admin/properties" element={<AllProperties />} />
        <Route path="/admin/inquiries" element={<AllInquiries />} />
        <Route path="/admin/contacts" element={<Contact />} />
      </Route>

      <Route element={<SellerLayout />}>
        <Route path="/dashboard" element={<SellerDashboard />} />
        <Route path="/add-property" element={<AddProperty />} />
      </Route>
    </Routes>
  );
};

export default App;
