import { Link } from "react-router-dom";
import { myPropertiesStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import {
  HiOutlineCheckCircle,
  HiOutlineLibrary,
  HiOutlinePencilAlt,
  HiOutlineTrash,
} from "react-icons/hi";
import { LuRefreshCcw } from "react-icons/lu";
import PropertyCard from "../../components/property/property-card";

const MyProperties = () => {
  const { token } = useAuthContext();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const deleteProperty = async (id) => {
    if (!window.confirm("Are your sure you want to delete this property?"))
      return;

    try {
      const res = await axios.delete(`${BACKEND_API_URL}/property/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        setProperties((prev) => prev.filter((pr) => pr._id !== id));
      }
    } catch (err) {
      console.error("Failed to delete property", err);
      alert("Failed to delete property");
    } finally {
      setLoading(false);
    }
  };

  const updatePropertyStatus = async (id, newStatus) => {
    try {
      const res = await axios.patch(
        `${BACKEND_API_URL}/property/${id}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.data.success) {
        setProperties((prev) =>
          prev.map((property) =>
            property._id === id ? { ...property, status: newStatus } : property,
          ),
        );
      }
    } catch (err) {
      console.error("Failed to update property status", err);
      alert("Failed to update property status");
    }
  };

  const getAvailableStatus = (p) => {
    return "sale";
  };

  const fetchMyProperties = async () => {
      try {
        const res = await axios.get(`${BACKEND_API_URL}/property/my`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const props = Array.isArray(res.data)
          ? res.data
          : res.data.properties || [];
        setProperties(props);
      } catch (err) {
        console.error("Failed to load your properties:", err);
        setError("Failed to load your properties.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    };

  useEffect(() => {
    fetchMyProperties();
  }, [token]);

  if (loading)
    return (
      <div className={styles.loaderFullPage}>
        <div className={styles.loader} />
      </div>
    );

  return (
    <div className={styles.fadeIn}>
      <div className={styles.fadeIn}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.heading}>My Listings</h1>
            <p className={styles.subheading}>
              Manage your listed properties and their status.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setRefreshing(true);
                fetchMyProperties();
              }}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <LuRefreshCcw size={20} className={refreshing ? "animate-spin" : ""} />
            </button>
            <Link to="/add-property" className={styles.addButton}>
              Add New Listing
            </Link>
          </div>
        </div>

        <div className={styles.content}>
          {!Array.isArray(properties) || properties.length === 0 ? (
            <div className={styles.emptyCard}>
              <div className={styles.emptyIconWrapper}>
                <HiOutlineLibrary size={40} color="#94a3b8" />
                <h2 className={styles.emptyTitle}>No properties found</h2>
                <p className={styles.emptyText}>
                  Start your journey by adding your first property listing.
                </p>
                <Link to="/add-property" className={styles.emptyButton}>
                  Add Your First Listing
                </Link>
              </div>
            </div>
          ) : (
            <div className={styles.grid}>
              {properties.map((p) => (
                <PropertyCard
                  key={p._id}
                  property={p}
                  renderActions={() => (
                    <>
                      <div className={styles.actionContainer}>
                        <div className={styles.selectWrapper}>
                          <select
                            value={p.status === "sale" ? "available" : p.status}
                            onChange={(e) => {
                              const val = e.target.value;
                              if (val === "available") {
                                updatePropertyStatus(
                                  p._id,
                                  getAvailableStatus(p),
                                );
                              } else {
                                updatePropertyStatus(p._id, val);
                              }
                            }}
                            onClick={(e) => e.stopPropagation()}
                            onMouseDown={(e) => e.stopPropagation()}
                            className={`${styles.select} ${p.status === "sold" ? styles.selectSold : styles.selectAvailable}`}
                          >
                            <option value="available">Available</option>
                            <option value="sold">Sold</option>
                          </select>
                          <div className={styles.selectIcon}>
                            <HiOutlineCheckCircle size={14} />
                          </div>
                        </div>

                        <Link
                          to={`/edit-property/${p._id}`}
                          className={styles.editButton}
                        >
                          <HiOutlinePencilAlt /> Edit
                        </Link>
                        <button
                          className={styles.deleteButton}
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteProperty(p._id);
                          }}
                        >
                          <HiOutlineTrash />
                        </button>
                      </div>
                    </>
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyProperties;
