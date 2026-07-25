import { useEffect, useState } from "react";
import { adminPropertiesStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import PropertyCard from "../../components/property/property-card";
import { Link } from "react-router-dom";
import { HiOutlineExternalLink, HiOutlineTrash } from "react-icons/hi";

const AllProperties = () => {
  const { token } = useAuthContext();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const deleteProperty = async (id) => {
    if (!window.confirm("Are your sure you want to delete this property?"))
      return;

    try {
      const res = await axios.delete(
        `${BACKEND_API_URL}/admin/properties/${id}`,
        { headers: { Authorization: `Bearer ${token}` } },
      );

      if (res.data.success) {
        setProperties((prev) => prev.filter((pr) => pr._id !== id));
      }
    } catch (err) {
      console.error("Failed to delete property", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await axios.get(`${BACKEND_API_URL}/admin/properties`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const props = Array.isArray(res.data)
          ? res.data
          : res.data.properties || [];
        setProperties(props);
      } catch (err) {
        console.error("Failed to fetch properties:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [token]);

  if (loading)
    return (
      <div className={styles.loaderFullPage}>
        <div className={styles.loader} />
      </div>
    );

  return (
    <>
      <div className={styles.headerContainer}>
        <h1 className={styles.pageTitle}>Property Moderation</h1>
        <p className={styles.pageSubtitle}>
          Review and manage all property listing across the platform.
        </p>
      </div>

      <div className={styles.headerContainer}>
        {properties.length === 0 ? (
          <div className={styles.emptyStateCard}>
            No properties pending moderation.
          </div>
        ) : (
          <div className={styles.propertiesGrid}>
            {properties.map((p) => (
              <PropertyCard
                key={p._id}
                property={p}
                renderActions={() => (
                  <div className={styles.actionWrapper}>
                    <div className={styles.sellerInfo}>
                      <div className={styles.sellerName}>
                        Seller : {p.seller?.name || "Unknown"}
                      </div>
                      <div className={styles.sellerEmail}>
                        {p.seller?.email || "N/A"}
                      </div>
                    </div>

                    <div className={styles.buttonGroup}>
                      <Link
                        to={`/property/${p._id}`}
                        className={styles.viewLink}
                      >
                        <HiOutlineExternalLink />
                      </Link>

                      {/* Delete property btn */}
                      <button
                        className={styles.deleteButton}
                        onClick={() => deleteProperty(p._id)}
                      >
                        <HiOutlineTrash size={16} />
                      </button>
                    </div>
                  </div>
                )}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default AllProperties;
