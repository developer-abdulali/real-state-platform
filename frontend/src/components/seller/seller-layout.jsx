import { useState } from "react";
import { sellerLayoutStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import { Outlet, useLocation } from "react-router-dom";
import SellerSidebar from "./seller-sidebar";
import PendingApproval from "../../pages/seller/pending-approval";
import DashboardNavbar from "../navigation/dashboard-navbar";

const SellerLayout = () => {
  const { token, user } = useAuthContext();
  const location = useLocation();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const isPublicDashboardRoute = ["/contact", "/profile"].includes(
    location.pathname,
  );

  return (
    <div className={styles.container}>
      <SellerSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className={styles.contentWrapper}>
        <DashboardNavbar onMenuClick={() => setIsSidebarOpen(true)} />

        <div className={styles.main}>
          {user?.isApproved || isPublicDashboardRoute ? (
            <Outlet />
          ) : (
            <PendingApproval />
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerLayout;
