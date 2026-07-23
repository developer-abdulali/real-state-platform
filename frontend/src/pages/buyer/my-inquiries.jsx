import { useEffect, useState } from "react";
import { myInquiriesStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import Navbar from "../../components/navbar";
import {
  HiCalendar,
  HiChatAlt2,
  HiCheckCircle,
  HiExternalLink,
  HiHome,
  HiMail,
  HiOutlineChatAlt2,
  HiUser,
} from "react-icons/hi";

const MyInquiries = () => {
  const { token, user } = useAuthContext();
  const navigate = useNavigate();

  const isSeller = user?.role === "seller";

  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("null");

  const markAsRead = async (id) => {
    try {
      await axios.patch(
        `${BACKEND_API_URL}/api/inquiry/${id}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setInquiries(
        inquiries.map((inq) =>
          inq._id === id ? { ...inq, isRead: true } : inq,
        ),
      );
    } catch (err) {
      console.error("Failde to mark as read inquiry:", err);
      alert("Error fetching inquiries");
    } finally {
      setLoading(false);
    }
  };

  // Start chat function
  const handleStartChat = async (inq) => {
    try {
      const res = await axios.post(
        `${BACKEND_API_URL}/api/chat/start`,
        { propertyId: inq.property?._id, buyerId: inq.property?._id },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      navigate("/chat-messages", { state: { chat: res.data } });
    } catch (err) {
      console.error("Error while starting chat:", err);
      alert("Error while starting chat:");
    }
  };

  useEffect(() => {
    const fetchInquiries = async () => {
      if (!user) return;

      try {
        const endPoint = user?.role === "seller" ? "seller" : "my";
        const res = await axios.get(
          `${BACKEND_API_URL}/api/inquiry/${endPoint}`,
          { headers: { Authorization: `Bearer ${token}` } },
        );

        setInquiries(res.data.inquiries || []);
      } catch (err) {
        console.error("Error fetching inquiries:", err);
        setError(err.response?.data?.message || "Error fetching inquiries");
      } finally {
        setLoading(false);
      }
    };

    fetchInquiries();
  }, [token, user]);

  // Show error if error === true
  if (error) {
    <div
      className={
        user?.role !== "seller" ? styles.bgBgAltMinH : styles.bgTransparentHAuto
      }
    >
      {user?.role !== "seller" && <Navbar />}

      <div className={styles.containerPy12TextCenter}>
        <div className={styles.cardPremiumPy16Px8}>
          <h2 className={styles.textDangerMb4}>Error</h2>
          <p className={styles.mb8}>{error}</p>

          <button
            className={styles.btnPrimary}
            onChange={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    </div>;
  }

  // Show loading if loading === true
  if (loading)
    return (
      <div className={styles.loaderFullPage}>
        <div className={styles.loader} />
      </div>
    );

  return (
    <div
      className={
        user?.role !== "seller" ? styles.bgBgAltMinH : styles.bgTransparentHAuto
      }
    >
      {user?.role !== "seller" && <Navbar />}

      <div
        className={`${styles.containerFadeIn} ${user?.roler !== "seller" ? styles.py12Pt12 : styles.pt0}`}
      >
        <div className={styles.mb12}>
          <h1 className={styles.heading}>
            {isSeller ? "Customer Inquiries" : "My Inquiries"}
          </h1>
          <p className={styles.textMuted}>
            {isSeller
              ? "Review and respond to interest in your properties"
              : "Track the status of your property inquiries."}
          </p>
        </div>

        {inquiries?.length === 0 ? (
          <div className={styles.cardPremiumPy24Px8TextCenter}>
            <div className={styles.iconContainer}>
              <HiOutlineChatAlt2 size={40} />
            </div>

            <h2 className={styles.mb4}>
              No inquiries {isSeller ? "received" : "sent"}
            </h2>

            <p className={styles.textMutedMb8}>
              {isSeller
                ? "You haven't received any inquiries yet. Better listings get to more attention!"
                : "You haven't contacted and seller yet. Interested in a property? Send an inquiry!"}
            </p>

            <Link to="/" className={styles.btnPrimary}>
              {isSeller ? "Improve My Listings" : "Discover Properties"}
            </Link>
          </div>
        ) : (
          <div className={styles.flexColGap6}>
            {inquiries.map((inq) => (
              <div key={inq._id} className={styles.inquiryCard}>
                <div className={styles.inquiryMain}>
                  <div className={styles.iconWrapper}>
                    <HiHome className={styles.iconSize} />
                  </div>
                  <div className={styles.flex1}>
                    <div className={styles.titleRow}>
                      <h3 className={styles.titleText}>
                        {inq.property?.title}
                      </h3>
                      <span
                        className={`${styles.badge} ${inq.isRead ? styles.badgeRead : styles.badgeNew}`}
                      >
                        {inq.isRead ? "READ" : "NEW"}
                      </span>
                    </div>

                    {isSeller && (
                      <div className={styles.buyerInfo}>
                        <div className={styles.infoItem}>
                          <HiUser className={styles.textMutedSmall} />{" "}
                          <span className={styles.fontSemibold}>
                            {inq.buyer?.name}
                          </span>
                        </div>

                        <div className={styles.infoItem}>
                          <HiMail className={styles.textMutedSmall} />{" "}
                          <span className={styles.fontSemibold}>
                            {inq.buyer?.email}
                          </span>
                        </div>

                        <div className={styles.infoItem}>
                          <HiUser className={styles.textMutedSmall} />{" "}
                          <span className={styles.fontSemibold}>
                            {inq.buyer?.phone || "No phone number provided"}
                          </span>
                        </div>
                      </div>
                    )}

                    <p className={styles.message}>"{inq.message}"</p>

                    <div className={styles.meta}>
                      <div className={styles.flexItemsCenterGap2}>
                        <HiCalendar size={16} />{" "}
                        {isSeller ? "Received" : "Sent"} on{" "}
                        {new Date(inq.createdAt).toLocaleDateString()}
                      </div>

                      {!isSeller && (
                        <div className={styles.flexItemsCenterGap2}>
                          <HiCheckCircle size={16} />{" "}
                          {inq?.isRead ? "Seller viewed" : "Waiting for seller"}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className={styles.actions}>
                  <Link
                    to={`/property/${inq.property?._id}`}
                    className={styles.btnOutline}
                  >
                    View Property <HiExternalLink />
                  </Link>

                  {isSeller && !inq.isRead && (
                    <button
                      onClick={() => markAsRead(inq._id)}
                      className={styles.btnPrimaryWhitespaceNowrap}
                    >
                      Mark As Read
                    </button>
                  )}

                  {isSeller && (
                    <button
                      onClick={() => handleStartChat(inq)}
                      className={styles.btnPrimaryWhitespaceNowrap}
                    >
                      <HiChatAlt2 /> Message
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyInquiries;
