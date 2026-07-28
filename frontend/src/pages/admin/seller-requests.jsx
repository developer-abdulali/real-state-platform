import { useEffect, useState } from "react";
import { sellerRequestsStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import {
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineMail,
} from "react-icons/hi";
import { LuRefreshCcw } from "react-icons/lu";

const SellerRequests = () => {
  const { token } = useAuthContext();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Approve seller account function
  const approveSellerRequest = async (id) => {
    try {
      const res = await axios.patch(
        `${BACKEND_API_URL}/admin/approve-seller/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );

      if (res.data.success) setRequests(res.data.pendingSellers);
    } catch (err) {
      console.error("Failed to approve seller request:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSellerRequests = async () => {
      try {
        const res = await axios.get(
          `${BACKEND_API_URL}/admin/pending-sellers`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        if (res.data.success) setRequests(res.data.pendingSellers);
      } catch (err) {
        console.error("Failed to fetch seller requests:", err);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    };

  useEffect(() => {
    fetchSellerRequests();
  }, [token]);

  if (loading)
    return (
      <div className={styles.loaderFullPage}>
        <div className={styles.loader} />
      </div>
    );

  return (
    <div className={styles.container}>
      <div className={styles.headerContainer}>
        <div className="flex items-start justify-between">
          <div>
            <h1 className={styles.pageTitle}>Seller Verification</h1>
            <p className={styles.pageSubtitle}>
              Review and approve new seller registration requests.
            </p>
          </div>
          <button
            onClick={() => {
              setRefreshing(true);
              fetchSellerRequests();
            }}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <LuRefreshCcw size={20} className={refreshing ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardInner}>
          <h2 className={styles.sectionTitle}>
            Pending Requests ({requests?.length})
          </h2>

          {requests?.length === 0 ? (
            <div className={styles.emptyState}>
              <HiOutlineCheckCircle
                size={48}
                className={styles.emptyStateIcon}
              />
              <p>No pending seller requests at the moment.</p>
            </div>
          ) : (
            <div className={styles.requestGrid}>
              {requests?.map((req) => (
                <div key={req._id} className={styles.requestCard}>
                  <div className={styles.requestHeader}>
                    <div className={styles.avatar}>
                      {req.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <div className={styles.requestName}>{req.name}</div>
                      <div className={styles.requestDate}>
                        <HiOutlineClock /> Joined{" "}
                        {new Date(req.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  <div className={styles.contactInfo}>
                    <div className={styles.contactItem}>
                      <HiOutlineMail size={18} className="text-primary" />{" "}
                      {req.email}
                    </div>
                    {req.phone && (
                      <div className={styles.contactItem}>
                        <HiOutlineMail size={18} className="text-primary" />{" "}
                        {req.phone}
                      </div>
                    )}
                  </div>

                  <button
                    className={styles.approveButton}
                    onClick={() => approveSellerRequest(req._id)}
                  >
                    <HiOutlineCheckCircle size={20} />
                    Approve Seller
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerRequests;
