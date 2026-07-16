import { Link, useNavigate, useParams } from "react-router-dom";
import { propertyDetailsStyles as styles } from "../assets/dummyStyles";
import Navbar from "../components/navbar";
import { useAuthContext } from "../context/authContext";
import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_API_URL } from "../config";
import {
  HiChevronLeft,
  HiChevronRight,
  HiLocationMarker,
  HiX,
} from "react-icons/hi";

const PropertyDetails = () => {
  const { id } = useParams();
  const { user, token } = useAuthContext();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [similarProperties, setSimilarProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [inquiry, setInquiry] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [inquiryStatus, setInquiryStatus] = useState({
    loading: false,
    success: false,
    error: null,
  });
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Handle wishlist toggle
  const handleWishlistToggle = async () => {
    if (!user) return navigate("/login");

    try {
      if (isInWishlist) {
        await axios.delete(`${BACKEND_API_URL}/api/wishlist/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setIsInWishlist(false);
      } else {
        await axios.post(
          `${BACKEND_API_URL}/api/wishlist/${id}`,
          {},
          { headers: { Authorization: `Bearer ${token}` } },
        );

        setIsInWishlist(true);
      }
    } catch (err) {
      console.err("Failed to update wishlist", err);
      alert("Failed to update wishlist");
    }
  };

  // Handle inquiry submit
  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    if (!user) return navigate("/login");
    if (user.role !== "buyer") return alert("Only buyer can send inquiries");
    setInquiryStatus({ ...inquiryStatus, loading: true });

    try {
      await axios.post(
        `${BACKEND_API_URL}/api/inquiry`,
        {
          propertyId: id,
          message: inquiry.message,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setInquiryStatus({ loading: false, success: true, error: null });
      setInquiry({ ...inquiry, message: "" });
    } catch (err) {
      console.error("Failed to send inquiry message", err);
      setInquiryStatus({
        loading: false,
        success: true,
        error: "Failed to send inquiry",
      });
    }
  };

  // Handle start chat
  const handleStartChat = async () => {
    if (!user) return navigate("/login");
    if (user.role !== "buyer") return alert("Only buyer can chat with seller");

    try {
      const res = await axios.post(
        `${BACKEND_API_URL}/api/chat`,
        { propertyId: id, sellerId: property.seller._id },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      const chat = res.data;

      await axios.post(
        `${BACKEND_API_URL}/api/chat/send`,
        {
          chatId: chat._id,
          text: `(Context: Interested in property "${property.title}")`,
          image: property.images[0],
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      navigate("/chat-messages", { state: { chat } });
    } catch (err) {
      console.err("Error starting chat", err);
      alert("Failed to start chat");
    }
  };

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(property?.price);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = () =>
    setLightboxIndex((prev) => (prev + 1) % property.images.length);
  const prevImage = () =>
    setLightboxIndex(
      (prev) => (prev - 1 + property.images.length) % property.images.length,
    );

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);

        const res = await axios.get(`${BACKEND_API_URL}/api/property/${id}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        setProperty(res.data.property);
        setSimilarProperties(res.data.similarProperties || []);

        if (user && user.role === "buyer") {
          const wishRes = await axios.get(
            `${BACKEND_API_URL}/api/property/${id}`,
            { headers: { Authorization: `Bearer ${token}` } },
          );

          const found = wishRes.data.some((item) => item.property?._id === id);
          setIsInWishlist(found);
        }

        setLoading(false);
      } catch (err) {
        setError("Failed to load property details", err);
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id, user, token]);

  if (loading)
    return (
      <div className="loader-full-page">
        <div className="loader"></div>
      </div>
    );

  if (error || !property)
    return (
      <div
        className="container"
        style={{ padding: "4rem", textAlign: "center" }}
      >
        {error || "Property not found"}
      </div>
    );

  return (
    <div className={styles.pageContainer}>
      <Navbar />

      <main className={styles.mainContainer}>
        <nav className={styles.breadcrumbs}>
          <Link to="/" className={styles.breadcrumbLink}>
            Home
          </Link>
          <HiChevronRight />
          <Link to="/properties" className={styles.breadcrumbLink}>
            Listings
          </Link>
          <HiChevronRight />
          <span className={styles.breadcrumbCurrent}>{property.title}</span>
        </nav>

        <div className={styles.galleryContainer}>
          <div
            className={styles.galleryGrid}
            style={{
              gridTemplateColumns:
                property.images.length > 1 ? "repeat(4, 1fr)" : "1fr",
              gridTemplateRows:
                property.images.length > 1 ? "repeat(2, 180px)" : "400px",
            }}
          >
            <div
              className={styles.galleryMainItem(property.images.length > 1)}
              onClick={() => openLightbox(0)}
            >
              <img
                src={property.images[0]}
                alt="property image"
                className={styles.galleryImage}
              />
            </div>

            {property.images.slice(1, 5).map((img, i) => (
              <div
                key={i}
                className={styles.gallerySideItem}
                onClick={() => openLightbox(i + 1)}
              >
                <img src={img} alt="image" className={styles.galleryImage} />
                {i === 3 && property.images > 5 && (
                  <div className={styles.galleryMoreOverlay}>
                    +{property.image.length - 5}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className={styles.mobileSliderContainer}>
            <div className={styles.mobileSliderTrack}>
              {property.images.map((img, i) => (
                <div
                  key={i}
                  className={styles.mobileSlide}
                  onClick={() => openLightbox(i)}
                >
                  <img
                    src={img}
                    alt="image"
                    className={styles.mobileSlideImage}
                  />
                  <div className={styles.mobileSlideCounter}>
                    {i + 1}/{property.images.length}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Light box model */}
        {lightboxIndex !== null && (
          <div className={styles.lightboxOverlay} onClick={closeLightbox}>
            <button onClick={closeLightbox} className={styles.lightboxCloseBtn}>
              <HiX size={24} className={styles.lightboxCloseIcon} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className={styles.lightboxContent}
            >
              <img
                src={property.images[lightboxIndex]}
                alt="images"
                className={styles.lightboxImage}
              />

              {property.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className={styles.lightboxPrevBtn}
                  >
                    <HiChevronLeft size={30} />
                  </button>
                  <button
                    onClick={nextImage}
                    className={styles.lightboxNextBtn}
                  >
                    <HiChevronRight size={30} />
                  </button>
                </>
              )}

              <div className={styles.lightboxCounter}>
                {lightboxIndex + 1}/{property.images.length}
              </div>
            </div>
          </div>
        )}

        {/* Main content */}
        <div className={styles.detailsLayout}>
          <div className={styles.infoColumn}>
            <div className={styles.infoHeader}>
              <div className={styles.titleWrapper}>
                <div className={styles.badgeWrapper}>
                  <span className={styles.premiumBadge}>Premuim Listing</span>
                </div>
                <h1 className={styles.propertyTitle}>{property.title}</h1>
                <p className={styles.propertyLocation}>
                  <HiLocationMarker className={styles.locationIcon} />
                  <span className={styles.locationText}>
                    {property.area}, {property.city}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PropertyDetails;
