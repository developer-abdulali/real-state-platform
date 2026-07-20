import { useEffect, useState } from "react";
import { pendingApprovalStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import {
  HiOutlineClock,
  HiOutlineRefresh,
  HiOutlineSupport,
} from "react-icons/hi";
import { Link } from "react-router-dom";

const PendingApproval = () => {
  const { user, logoutUser, refreshUser } = useAuthContext();
  const [refreshing, setRefreshing] = useState();

  // Manual refresh function
  const manualRefresh = async () => {
    setRefreshing(true);
    await refreshUser();
    setTimeout(() => setRefreshing(false), 1000);
  };

  // Auto refresh
  useEffect(() => {
    const interval = setInterval(() => {
      refreshUser();
    }, [10000]);

    return () => clearInterval(interval);
  }, [refreshUser]);

  return (
    <div className={styles.container}>
      <div className={styles.iconCircle}>
        <HiOutlineClock size={48} />
      </div>

      <h1 className={styles.heading}>Approval Pending</h1>
      <p className={styles.description}>
        Hello {user?.name}, your seller account is currently under review by our
        administration team. Approval usally takes less than 24 hours. You'll
        get full dashboard access once verified
      </p>

      <div className={styles.buttonGroup}>
        <a href="/properties" className={styles.browseButton}>
          Browse Properties
        </a>

        <button
          onClick={manualRefresh}
          disable={refreshing}
          className={`${styles.refreshButtonBase} ${
            refreshing
              ? styles.refreshButtonDisabled
              : styles.refreshButtonEnabled
          }`}
        >
          <HiOutlineRefresh
            size={20}
            className={refreshing ? "animate-spin" : ""}
          />

          {refreshing ? "Checking..." : "Check Status Now"}
        </button>
      </div>

      <div className={styles.supportContainer}>
        <HiOutlineSupport size={18} />
        Need Help?{" "}
        <Link to="/contact" className={styles.supportLink}>
          Contact Support
        </Link>
      </div>
    </div>
  );
};

export default PendingApproval;
