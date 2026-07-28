import { useEffect, useState } from "react";
import { adminContactsStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import { HiOutlineClock, HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { LuRefreshCcw } from "react-icons/lu";

const AllContact = () => {
  const { token } = useAuthContext();

  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchContacts = async () => {
      try {
        const res = await axios.get(`${BACKEND_API_URL}/contact`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        console.log("ADMIN Contact", res.data);

        if (res.data.success) setContacts(res.data.messages);
      } catch (err) {
        console.error("Failed to fetch contacts:", err);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    };

  useEffect(() => {
    fetchContacts();
  }, [token]);

  if (loading)
    return (
      <div className="loader-full-page">
        <div className="loader" />
      </div>
    );

  return (
    <>
      <div className={styles.container}>
        <div className="flex items-start justify-between">
          <div>
            <h1 className={styles.heading}>Contact Requests</h1>
            <p className={styles.subheading}>
              Read and manage inquiries from platform users.
            </p>
          </div>
          <button
            onClick={() => {
              setRefreshing(true);
              fetchContacts();
            }}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <LuRefreshCcw size={20} className={refreshing ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Index ({contacts?.length})</h2>
        </div>

        {contacts?.length === 0 ? (
          <div className={styles.emptyState}>
            <HiOutlineMail size={48} className={styles.emptyIcon} />
            <p>No contact yet. Index is clear</p>
          </div>
        ) : (
          <div className={styles.contactList}>
            {contacts?.map((cnt, i) => (
              <div key={i} className={styles.contactItem(i, contacts?.length)}>
                <div className={styles.contactHeader}>
                  <div className="flex gap-5">
                    <div className={styles.avatarWrapper(cnt.role)}>
                      {cnt.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <div className={styles.nameBadgeContainer}>
                        <h3 className={styles.name}>{cnt.name}</h3>
                        <span className={styles.roleBadge(cnt.role)}>
                          {cnt.role}
                        </span>
                      </div>

                      <div className={styles.contactDetails}>
                        <div className={styles.detailItem}>
                          <HiOutlineMail size={16} /> {cnt.email}
                        </div>
                        {cnt.phone && (
                          <div className={styles.detailItem}>
                            <HiOutlinePhone size={16} /> {cnt.phone}
                          </div>
                        )}

                        <div className={styles.detailItem}>
                          <HiOutlineClock size={16} />{" "}
                          {new Date(cnt.createdAt).toLocaleString([], {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.messageBox}>{cnt.message}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default AllContact;
