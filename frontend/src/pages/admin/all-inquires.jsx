import { useEffect, useState } from "react";
import { adminInquiriesStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import {
  HiOutlineAnnotation,
  HiOutlineCalendar,
  HiOutlineHome,
} from "react-icons/hi";
import { LuRefreshCcw } from "react-icons/lu";

const AllInquiries = () => {
  const { token } = useAuthContext();

  const [inquiries, setInquiries] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchInquiries = async () => {
      if (!token) return;
      try {
        const res = await axios.get(`${BACKEND_API_URL}/admin/inquiries`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.success) setInquiries(res.data.inquiries);
      } catch (err) {
        console.error("Failed to fetch inquiries:", err);
        setError(err?.response?.data?.message || err?.message);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    };

  useEffect(() => {
    fetchInquiries();
  }, [token]);

  if (error)
    return (
      <div className="error-container p-8 text-center text-[#dc2626]">
        <h3>Error loading inquiries</h3>
        <p>{error}</p>
        <button className="btn" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );

  if (loading)
    return (
      <div className="loader-full-page">
        <div className="loader" />
      </div>
    );

  return (
    <>
      <div className={styles.headerContainer}>
        <div className="flex items-start justify-between">
          <div>
            <h1 className={styles.headerTitle}>Platform Inquires</h1>
            <p className={styles.headerSubtitle}>
              Review communication between buyers and sellers.
            </p>
          </div>
          <button
            onClick={() => {
              setRefreshing(true);
              fetchInquiries();
            }}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <LuRefreshCcw size={20} className={refreshing ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      <div className={styles.listContainer}>
        {inquiries?.map((inq) => (
          <div key={inq._id}>
            <div className={styles.inquiryCard}>
              <div className={styles.cardTopSection}>
                <div className={styles.propertyInfoWrapper}>
                  <div className={styles.propertyIconWrapper}>
                    <HiOutlineHome size={24} />
                  </div>

                  <div className={styles.propertyTextWrapper}>
                    <div className={styles.propertyTitle}>
                      {inq.property?.title || "Unknown Property"}
                    </div>
                    <div className={styles.propertyId}>
                      Property ID: {inq.property?._id || "N/A"}
                    </div>
                  </div>
                </div>

                <div className={styles.dateWrapper}>
                  <HiOutlineCalendar className={styles.dateIcon} />{" "}
                  {new Date(inq.createdAt).toLocaleDateString()}
                </div>
              </div>

              <div className={styles.detailsGrid}>
                <div className={styles.detailCard}>
                  <div className={styles.detailLabel}>Buyer Details</div>
                  <div className={styles.detailName}>{inq.buyer?.name}</div>
                  <div className={styles.detailEmail}>{inq.buyer?.email}</div>
                </div>

                <div className={styles.detailCard}>
                  <div className={styles.detailLabel}>Seller Details</div>
                  <div className={styles.detailName}>{inq.seller?.name}</div>
                  <div className={styles.detailEmail}>{inq.seller?.email}</div>
                </div>
              </div>

              <div className={styles.messageContainer}>
                <div className={styles.messageHeader}>
                  <HiOutlineAnnotation />
                  Message
                </div>
                <p className={styles.messageText}>{inq.message}</p>
              </div>
            </div>
          </div>
        ))}

        {inquiries?.length === 0 && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIconWrapper}>
              <HiOutlineAnnotation size={48} className="mx-auto" />
            </div>
            <h2>No inquiries found</h2>
            <p className={styles.emptyText}>
              There are no inquires recorded on the platform yet.
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default AllInquiries;
