import { useAuthContext } from "../../context/authContext";
import { Navigate, Outlet } from "react-router-dom";

const ProtectRoute = ({ allowedRoles }) => {
  const { user, loading } = useAuthContext();

  if (loading) {
    return (
      <div className="flex items-center p-25">
        <div className="loader" />
      </div>
    );
  }

  const isGuestAllowed = allowedRoles?.includes(undefined);

  if (!user && !isGuestAllowed) {
    return <Navigate to="/login" replace />;
  }

  if (user && allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === "admin")
      return <Navigate to="/admin-dashboard" replace />;

    if (user.role === "seller") return <Navigate to="/dashboard" replace />;

    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

// Public route
const PublicRoute = () => {
  const { user, loading } = useAuthContext();

  if (loading) {
    return (
      <div className="flex items-center p-25">
        <div className="loader" />
      </div>
    );
  }

  if (user) {
    if (user.role === "admin") {
      return <Navigate to="/admin-dashboard" replace />;
    }

    if (user.role === "seller") return <Navigate to="/dashboard" replace />;

    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export { ProtectRoute, PublicRoute };
