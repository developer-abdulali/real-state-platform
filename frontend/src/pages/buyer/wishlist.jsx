import { useEffect, useState } from "react";
import { wishlistStyles as styles } from "../../assets/dummyStyles";
import Navbar from "../../components/navigation/navbar";
import { useAuthContext } from "../../context/authContext";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import { HiHeart, HiTrash } from "react-icons/hi";
import { LuRefreshCcw } from "react-icons/lu";
import { Link } from "react-router-dom";
import PropertyCard from "../../components/property/property-card";

const Wishlist = () => {
  const { token } = useAuthContext();

  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const removeFromWishlist = async (propertyId) => {
    if (!propertyId) {
      alert("Invalid property ID");
      return;
    }

    try {
      await axios.delete(`${BACKEND_API_URL}/wishlist/${propertyId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setWishlistItems((prev) =>
        prev.filter(
          (item) => item.property && item.property._id !== propertyId,
        ),
      );
    } catch (err) {
      const errMsg =
        err.response.data.message || "Failed to remove from wishlist";

      console.error(errMsg);
      alert(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const fetchWishlist = async () => {
      try {
        const res = await axios.get(`${BACKEND_API_URL}/wishlist`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setWishlistItems(res.data);
      } catch (err) {
        console.error("Failed to fetch wishlist items:", err);
        setError("Failed to fetch wishlist items");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    };

  useEffect(() => {
    fetchWishlist();
  }, [token]);

  if (loading)
    return (
      <div className={styles.loaderFullPage}>
        <div className={styles.loader} />
      </div>
    );

  return (
    <div className={styles.pageContainer}>
      <Navbar />

      <main className={styles.mainContainer}>
        <div className={styles.headingWrapper}>
          <div className="flex items-start justify-between">
            <div>
              <h1 className={styles.heading}>Your Wishlist</h1>
              <p className={styles.subheading}>
                Properties you've saved for leter.
              </p>
            </div>
            <button
              onClick={() => {
                setRefreshing(true);
                fetchWishlist();
              }}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <LuRefreshCcw size={20} className={refreshing ? "animate-spin" : ""} />
            </button>
          </div>
        </div>

        {wishlistItems?.length === 0 ? (
          <div className={styles.emptyCard}>
            <div className={styles.emptyIconWrapper}>
              <HiHeart size={40} />
            </div>
            <h2 className={styles.emptyTitle}>Your wishlist is empty</h2>
            <p className={styles.emptyText}>
              Start exploring properties and save you favourites.
            </p>

            <Link to="/properties" className={styles.browseButton}>
              Browse Properties
            </Link>
          </div>
        ) : (
          <div className={styles.gridContainer}>
            {wishlistItems
              ?.filter((item) => item.property)
              .map((item) => (
                <PropertyCard
                  key={item.property._id}
                  property={item.property}
                  showWishlistButton={false}
                  renderActions={() => (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        removeFromWishlist(item.property._id);
                      }}
                      className={styles.removeButton}
                    >
                      <HiTrash size={18} />
                      Remove From Wishlist
                    </button>
                  )}
                />
              ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Wishlist;
