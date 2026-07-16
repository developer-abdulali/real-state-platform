// import { useEffect, useState } from "react";
// import { landingPageStyles as styles } from "../assets/dummyStyles";
// import PropertyCard from "./property-card";
// import { useAuthContext } from "../context/authContext";
// import { BACKEND_API_URL } from "../config";
// import axios from "axios";

// const FeatureCollection = () => {
//   const { user, token } = useAuthContext();

//   const [wishlistedIds, setWishlistedIds] = useState([]);
//   const [propertyCounts, setPropertyCounts] = useState([]);
//   const [properties, setProperties] = useState([]);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Get wishlist function
//   const fetchedWishlist = async () => {
//     try {
//       const res = await axios.get(`${BACKEND_API_URL}/api/wishlist`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setWishlistedIds(
//         res.data
//           .filter((item) => item.property)
//           .map((item) => String(item.property._id)),
//       );
//     } catch (err) {
//       console.error("Failed to fetch wishlist", err);
//     }
//   };

//   // Remove wishlist function
//   const handleToggleWishlist = async (propertyId) => {
//     try {
//       const isWishlisted = wishlistedIds.includes(propertyId);

//       if (isWishlisted) {
//         await axios.delete(`${BACKEND_API_URL}/api/wishlist/${propertyId}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         setWishlistedIds((prev) => prev.filter((id) => id !== propertyId));
//       } else {
//         await axios.post(
//           `${BACKEND_API_URL}/api/wishlist/${propertyId}`,
//           {},
//           { headers: { Authorization: `Bearer ${token}` } },
//         );
//       }

//       // Add wishlist
//       setWishlistedIds((prev) => [...prev, propertyId]);
//     } catch (err) {
//       console.error("Failed to add wishlist", err);
//     }
//   };

//   // Fetch counts
//   const fetchCounts = async () => {
//     try {
//       const res = await axios.get(`${BACKEND_API_URL}/api/property/counts`);

//       if (res.data.success) setPropertyCounts(res.data.counts);
//     } catch (err) {
//       console.error("Failed to fetch property counts", err);
//     }
//   };

//   // Fetch properties
//   const fetchProperties = async (search = "") => {
//     try {
//       setLoading(true);
//       const res = await axios.get(
//         `${BACKEND_API_URL}/api/property?city=${search}`,
//       );
//       setProperties(res.data.properties || res.data || []);
//       setError(null);
//     } catch (err) {
//       console.error("Failed to fetch properties", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProperties();
//     fetchCounts();

//     if (user) fetchedWishlist();
//   }, [user]);

//   return (
//     <section className={styles.featuredSection}>
//       <div className={styles.container}>
//         <div className={styles.featuredHeader}>
//           <span className={styles.featuredBadge}>Handpicked For You</span>
//           <h2 className={styles.featureTitle}>Featured Collections</h2>
//           <p className={styles.featuredSubtitle}>
//             Discover high-value properties curated by our experts for their
//             exceptional design, location, and investment potential.
//           </p>
//         </div>

//         {loading ? (
//           <div className={styles.loadingContainer}>
//             <div className={styles.loader}></div>
//           </div>
//         ) : error ? (
//           <div className={styles.errorContainer}>
//             <p>{error}</p>
//           </div>
//         ) : (
//           <div className={styles.propertiesGrid}>
//             {properties
//               .filter((p) => p)
//               .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
//               .slice(0, 6)
//               .map((property) => (
//                 <PropertyCard
//                   key={property._id}
//                   property={property}
//                   isWishlisted={wishlistedIds.includes(String(property._id))}
//                   onToggleWishlist={handleToggleWishlist}
//                 />
//               ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// };

// export default FeatureCollection;

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { landingPageStyles as styles } from "../assets/dummyStyles";
import PropertyCard from "./property-card";
import { useAuthContext } from "../context/authContext";
import { BACKEND_API_URL } from "../config";

const FeatureCollection = () => {
  const { user, token } = useAuthContext();

  const [wishlistedIds, setWishlistedIds] = useState([]);
  const [propertyCounts, setPropertyCounts] = useState([]);
  const [properties, setProperties] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch wishlist
  const fetchedWishlist = useCallback(async () => {
    if (!token) return;

    try {
      const res = await axios.get(`${BACKEND_API_URL}/api/wishlist`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setWishlistedIds(
        res.data
          .filter((item) => item.property)
          .map((item) => String(item.property._id)),
      );
    } catch (err) {
      console.error("Failed to fetch wishlist:", err);
    }
  }, [token]);

  // Toggle wishlist
  const handleToggleWishlist = useCallback(
    async (propertyId) => {
      if (!token) return;

      try {
        const isWishlisted = wishlistedIds.includes(propertyId);

        if (isWishlisted) {
          await axios.delete(`${BACKEND_API_URL}/api/wishlist/${propertyId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          setWishlistedIds((prev) => prev.filter((id) => id !== propertyId));
        } else {
          await axios.post(
            `${BACKEND_API_URL}/api/wishlist/${propertyId}`,
            {},
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );

          setWishlistedIds((prev) => [...prev, propertyId]);
        }
      } catch (err) {
        console.error("Failed to update wishlist:", err);
      }
    },
    [token, wishlistedIds],
  );

  // Fetch property counts
  const fetchCounts = useCallback(async () => {
    try {
      const res = await axios.get(`${BACKEND_API_URL}/api/property/counts`);

      if (res.data.success) {
        setPropertyCounts(res.data.counts);
      }
    } catch (err) {
      console.error("Failed to fetch property counts:", err);
    }
  }, []);

  // Fetch properties
  const fetchProperties = useCallback(async (search = "") => {
    try {
      setLoading(true);

      const res = await axios.get(
        `${BACKEND_API_URL}/api/property?city=${search}`,
      );

      setProperties(res.data.properties || res.data || []);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch properties:", err);
      setError("Failed to fetch properties.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([
        fetchProperties(),
        fetchCounts(),
        user ? fetchedWishlist() : Promise.resolve(),
      ]);
    };

    loadData();
  }, [user, fetchProperties, fetchCounts, fetchedWishlist]);

  return (
    <section className={styles.featuredSection}>
      <div className={styles.container}>
        <div className={styles.featuredHeader}>
          <span className={styles.featuredBadge}>Handpicked For You</span>

          <h2 className={styles.featureTitle}>Featured Collections</h2>

          <p className={styles.featuredSubtitle}>
            Discover high-value properties curated by our experts for their
            exceptional design, location, and investment potential.
          </p>
        </div>

        {loading ? (
          <div className={styles.loadingContainer}>
            <div className={styles.loader}></div>
          </div>
        ) : error ? (
          <div className={styles.errorContainer}>
            <p>{error}</p>
          </div>
        ) : (
          <div className={styles.propertiesGrid}>
            {properties
              .filter(Boolean)
              .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
              .slice(0, 6)
              .map((property) => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  isWishlisted={wishlistedIds.includes(String(property._id))}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeatureCollection;
