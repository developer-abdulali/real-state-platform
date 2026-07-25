import { useState } from "react";
import { Outlet } from "react-router-dom";
import { adminLayoutStyles as styles } from "../../assets/dummyStyles";
import AdminSidebar from "./admin-sidebar";
import DashboardNavbar from "../navigation/dashboard-navbar";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={styles.layout}>
      <AdminSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className={styles.mainWrapper}>
        <DashboardNavbar
          onMenuClick={() => setIsSidebarOpen((prev) => !prev)}
        />

        <div className={styles.mainContent}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
