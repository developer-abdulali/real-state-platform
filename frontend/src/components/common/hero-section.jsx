import React, { useEffect, useState } from "react";
import { landingPageStyles as styles } from "../../assets/dummyStyles";
import { HiLocationMarker } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/authContext";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";

const HeroSection = () => {
  const navigate = useNavigate();
  const { user, token } = useAuthContext();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState(null);
  const [propertyType, setPropertyType] = useState("Select Type");
  const [propertyCounts, setPropertyCounts] = useState({
    flat: 0,
    villa: 0,
    penthouse: 0,
    commercial: 0,
  });

  const [wishlistedIds, setWishlistedIds] = useState([]);

  useEffect(() => {
    fetchProperties();
    fetchCounts();

    if (user) fetchedWishlist();
  }, [user]);

  // Get wishlist function
  const fetchedWishlist = async () => {
    try {
      const res = await axios.get(`${BACKEND_API_URL}/api/wishlist`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setWishlistedIds(
        res.data
          .filter((item) => item.property)
          .map((item) => String(item.property._id)),
      );
    } catch (err) {
      console.error("Failed to fetch wishlist", err);
    }
  };

  // Remove wishlist function
  const handleToggleWishlist = async (propertyId) => {
    try {
      const isWishlisted = wishlistedIds.includes(propertyId);

      if (isWishlisted) {
        await axios.delete(`${BACKEND_API_URL}/api/wishlist${propertyId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setWishlistedIds((prev) => prev.filter((id) => id !== propertyId));
      } else {
        await axios.post(
          `${BACKEND_API_URL}/api/wishlist/${propertyId}`,
          {},
          { headers: { Authorization: `Bearer ${token}` } },
        );
      }

      // Add wishlist
      setWishlistedIds((prev) => [...prev, propertyId]);
    } catch (err) {
      console.error("Failed to add wishlist", err);
    }
  };

  // Fetch counts
  const fetchCounts = async () => {};

  const handleSubmit = () => {};

  return (
    <section className={styles.heroSection}>
      <div className={styles.heroContent}>
        <span className={styles.badge}>Trusted by 20,000+ homeowners</span>
        <h1 className={styles.heroTitle}>
          Find Your <span className={styles.textGradient}>Perfect</span> Next
          Chapter.
        </h1>
        <p className={styles.heroSubtitle}>
          Experience the most advanced real estate search platform. Discover
          verified listings, connect with top agents, and find a place you'll
          love.
        </p>

        <form onSubmit={handleSubmit} className={styles.searchForm}>
          <div className={styles.searchField}>
            <div className={styles.textPrimary}>
              <HiLocationMarker size={26} />
            </div>
            <div className={styles.flexCol}>
              <label className={styles.labelSmall}>Location</label>
              <input
                type="text"
                placeholder="Where yor are looking?"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.inputTransparent}
              />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default HeroSection;
