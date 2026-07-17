import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/home-page";
import LoginUser from "./pages/login-user";
import Properties from "./pages/properties";
import PropertyDetails from "./pages/property-details";
import RegisterUser from "./pages/register-user";
import VerifyEmail from "./pages/verify-email";
import ForgotPassword from "./pages/forgot-password";
import ResetPasword from "./pages/reset-pasword";

const App = () => {
  return (
    <Routes>
      <Route path="/register" element={<RegisterUser />} />
      <Route path="/login" element={<LoginUser />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPasword />} />

      <Route path="/" element={<HomePage />} />
      <Route path="/properties" element={<Properties />} />
      <Route path="/property/:id" element={<PropertyDetails />} />
    </Routes>
  );
};

export default App;
