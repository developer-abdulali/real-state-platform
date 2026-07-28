import { useEffect, useState } from "react";
import { adminDashboardStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import {
  HiOutlineCheckCircle,
  HiOutlineLibrary,
  HiOutlineTicket,
  HiOutlineUserGroup,
} from "react-icons/hi";
import { LuRefreshCcw } from "react-icons/lu";

const AdminDashboard = () => {
  const { token } = useAuthContext();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProperties: 0,
    activeListings: 0,
    soldProperties: 0,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const res = await axios.get(`${BACKEND_API_URL}/admin/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) setStats(res.data.stats);
    } catch (err) {
      console.error("Failed to load admin dashboard stats:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [token]);

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers || 0,
      icon: HiOutlineUserGroup,
      color: "#0d9488",
      bg: "#ccfbf1",
    },
    {
      title: "Total Properties",
      value: stats.totalProperties || 0,
      icon: HiOutlineLibrary,
      color: "#f59e0b",
      bg: "#fef3c7",
    },
    {
      title: "Active Listings",
      value: stats.activeListings || 0,
      icon: HiOutlineTicket,
      color: "#3b82f6",
      bg: "#dbeafe",
    },
    {
      title: "Sold Properties",
      value: stats.soldProperties || 0,
      icon: HiOutlineCheckCircle,
      color: "#10b981",
      bg: "#dcfce7",
    },
  ];

  const systemHealthStats = [
    "Database",
    "Media Storage",
    "Auth Service",
    "API Gateway",
  ];

  if (loading)
    return (
      <div className={styles.loaderFullPage}>
        <div className={styles.loader} />
      </div>
    );

  return (
    <>
      <div className={styles.headerContainer}>
        <div>
          <h1 className={styles.pageTitle}>Admin Overview</h1>

          <p className={styles.pageSubtitle}>
            Welcome back, administrator. Here's today's summary.
          </p>
        </div>

        <button
          onClick={() => {
            setRefreshing(true);
            fetchDashboardData();
          }}
          className={styles.refreshButton}
        >
          <LuRefreshCcw size={20} className={refreshing ? "animate-spin" : ""} />
        </button>
      </div>

      {/* Stats grid */}
      <div className={styles.statsGrid}>
        {statCards.map((item, i) => (
          <div key={i} className={styles.statCard}>
            <div
              className={styles.statIconContainer}
              style={{ backgroundColor: item.bg, color: item.color }}
            >
              <item.icon size={22} />
            </div>

            <div>
              <div className={styles.statTitle}>{item.title}</div>
              <div className={styles.statValue}>
                {item.value.toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Second grid */}
      <div className={styles.secondGrid}>
        <div className={styles.systemHealthCard}>
          <h3 className={styles.systemHealthTitle}>System Health</h3>
          <div>
            {systemHealthStats?.map((service, i) => (
              <div key={i} className={styles.serviceItem}>
                <div className={styles.serviceName}>{service}</div>
                <div className={styles.statusContainer}>
                  <span className={styles.statusDot}></span>
                  <span className={styles.statTitle}>Online</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.adminToolsCard}>
          <h3 className={styles.adminToolsTitle}>Admin Tools</h3>
          <p className={styles.adminToolsDesc}>
            Quickly manage platform resources and tasks.
          </p>

          <div className={styles.adminToolsButtonsContainer}>
            <button className={styles.adminToolButton}>System Logs</button>
            <button className={styles.adminToolButton}>DB Backup</button>
            <button className={styles.adminToolButton}>Settings</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
