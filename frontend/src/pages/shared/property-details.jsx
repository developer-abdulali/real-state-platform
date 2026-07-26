import { Link, useNavigate, useParams } from "react-router-dom";
import { propertyDetailsStyles as styles } from "../../assets/dummyStyles";
import Navbar from "../../components/navigation/navbar";
import { useAuthContext } from "../../context/authContext";
import { useChatContext } from "../../context/chatContext";
import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import {
  HiBadgeCheck,
  HiCalendar,
  HiChatAlt,
  HiChevronLeft,
  HiChevronRight,
  HiCollection,
  HiHeart,
  HiLocationMarker,
  HiOutlineHeart,
  HiOutlineHome,
  HiOutlineUserGroup,
  HiOutlineViewGrid,
  HiX,
} from "react-icons/hi";
import PropertyCard from "../../components/property/property-card";

const PropertyDetails = () => {
  const { id } = useParams();
  const { user, token } = useAuthContext();
  const { sendMsg } = useChatContext();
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
        await axios.delete(`${BACKEND_API_URL}/wishlist/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setIsInWishlist(false);
      } else {
        await axios.post(
          `${BACKEND_API_URL}/wishlist/${id}`,
          {},
          { headers: { Authorization: `Bearer ${token}` } },
        );

        setIsInWishlist(true);
      }
    } catch (err) {
      console.error("Failed to update wishlist", err);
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
        `${BACKEND_API_URL}/inquiry`,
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
        `${BACKEND_API_URL}/chat/start`,
        { propertyId: id, sellerId: property.seller._id },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      const chat = res.data;
      const initialText = `Interested in property "${property.title}"`;

      const sendRes = await axios.post(
        `${BACKEND_API_URL}/chat/send`,
        {
          chatId: chat._id,
          text: initialText,
          image: property.images[0],
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      if (sendRes.data?.newMessage) {
        sendMsg(
          chat._id,
          initialText,
          sendRes.data.newMessage._id,
          sendRes.data.newMessage.createdAt,
          property.images[0],
          property.seller._id,
        );
      }

      navigate("/chat-messages", { state: { chat } });
    } catch (err) {
      console.error("Error starting chat", err);
      alert("Failed to start chat");
    }
  };

  const formattedPrice = new Intl.NumberFormat("en-PK", {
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

        const res = await axios.get(`${BACKEND_API_URL}/property/${id}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        setProperty(res.data.property);
        setSimilarProperties(res.data.similarProperties || []);

        if (user && user.role === "buyer") {
          const wishRes = await axios.get(`${BACKEND_API_URL}/wishlist`, {
            headers: { Authorization: `Bearer ${token}` },
          });

          const items = Array.isArray(wishRes.data)
            ? wishRes.data
            : wishRes.data.wishlist || [];
          const found = items.some((item) => item.property?._id === id);
          setIsInWishlist(found);
        }

        setLoading(false);
      } catch (err) {
        console.error("Failed to load property details", err);
        setError("Failed to load property details");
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

  const quickStats = [
    {
      label: "Bedrooms",
      value: property.bhk || 0,
      icon: HiOutlineHome,
    },
    {
      label: "Bathrooms",
      value:
        property.bathrooms || Math.max(1, (parseInt(property.bhk) || 1) - 1),
      icon: HiOutlineUserGroup,
    },
    {
      label: "Furnishing",
      value: property.furnishing || "N/A",
      icon: HiCollection,
    },
    {
      label: "Living Area",
      value: `${property.areaSize} sqft`,
      icon: HiOutlineViewGrid,
    },
    {
      label: "Type",
      value: property.propertyType,
      icon: HiCalendar,
    },
  ];

  const propertyDetails = [
    {
      label: "Property ID",
      value: property._id.slice(-8).toUpperCase(),
    },
    {
      label: "Added On",
      value: property?.createdAt
        ? new Date(property.createdAt).toLocaleDateString("en-PK")
        : "N/A",
      // value: new Date(property.createdAt).toLocaleDateString(),
    },
    { label: "Property Type", value: property.propertyType },
    { label: "Status", value: `For ${property.status}` },
  ];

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

              <div className={styles.actionButtons}>
                {(!user || user.role === "buyer") && (
                  <button
                    onClick={handleWishlistToggle}
                    className={styles.wishlistButton(isInWishlist)}
                  >
                    {isInWishlist ? (
                      <HiHeart size={26} fill="#ef4444" />
                    ) : (
                      <HiOutlineHeart size={26} />
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Quick stats */}
            <div className={styles.statsGrid}>
              {quickStats?.map((stat, i) => (
                <div key={i} className={styles.statCard}>
                  {stat.icon && (
                    <stat.icon size={18} className={styles.statIcon} />
                  )}
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.Label}</div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className={styles.descriptionSection}>
              <h3 className={styles.sectionTitle}>Description</h3>
              <p className={styles.descriptionText}>
                {property.description ||
                  "No description available for this property"}
              </p>
            </div>

            {/* Amenities */}
            <div className={styles.amenitiesSection}>
              <h3 className={styles.sectionTitle}>Amenities</h3>
              <div className={styles.amenitiesGrid}>
                {(property.amenities?.length
                  ? property.amenities
                  : ["Parking", "Security", "Water Supply", "Power Backup"]
                ).map((amn, i) => (
                  <div key={i} className={styles.amenityItem}>
                    <HiBadgeCheck size={18} className={styles.amenityIcon} />
                    <span className={styles.amenityText}>{amn}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.sidebarColumn}>
            <div
              className={styles.priceCard}
              style={{
                background: "var(--primary)",
              }}
            >
              <div className={styles.priceCardLabel}>
                {property.status?.toLowerCase() === "rent"
                  ? "Rental Details "
                  : "Listing Price"}
              </div>

              <div className={styles.priceCardValue}>
                {property.status?.toLowerCase() === "rent"
                  ? `RS${Number(property.price).toLocaleString("en-PRK")}`
                  : formattedPrice}
                {property.status?.toLowerCase() === "rent" && (
                  <span className={styles.priceCardPeriod}> /month</span>
                )}
              </div>

              {property.status?.toLowerCase() === "rent" && (
                <div className={styles.rentDetails}>
                  <div className={styles.rentDetailRow}>
                    <span className={styles.rentDetailLabel}>
                      Security Deposit
                    </span>
                    <span className={styles.rentDetailValue}>
                      RS{" "}
                      {Number(property.securityDeposit || 0).toLocaleString(
                        "en-PKR",
                      )}
                    </span>
                  </div>
                  <div className={styles.rentDetailRow}>
                    <span className={styles.rentDetailLabel}>Maintenance</span>
                    <span className={styles.rentDetailValue}>
                      RS
                      {Number(property.maintenance || 0).toLocaleString(
                        "en-PKR",
                      )}
                      /mo
                    </span>
                  </div>
                </div>
              )}

              <div className={styles.priceCardAvailability}>
                Available for{" "}
                {property.status?.toLowerCase() === "rent" ? "Rent" : "Sale"}
              </div>
            </div>

            {/* Seller & contact */}
            <div className={styles.sellerCard}>
              <div className={styles.sellerInfo}>
                <div className={styles.sellerAvatar}>
                  <img
                    src={
                      property.seller?.profilePic ||
                      `https://ui-avatars.com/api/?name=${property.seller?.name || "Seller"}&background=0d6e59&color=fff`
                    }
                    alt="Agent"
                    className={styles.sellerAvatarImage}
                  />
                </div>
                <div className={styles.sellerDetails}>
                  <div className={styles.sellerNameLink}>
                    <h4 className={styles.sellerName}>
                      {property.seller?.name || "Seller"}
                    </h4>
                  </div>
                  <div className={styles.sellerVerifiedBadge}>
                    <HiBadgeCheck className={styles.verifiedIcon} /> Verified
                    Seller
                  </div>
                </div>
              </div>

              <div className={styles.chatButtonWrapper}>
                <button className={styles.chatButton} onClick={handleStartChat}>
                  <HiChatAlt /> Chat
                </button>
              </div>

              {/* Inquiry Form */}
              <h4 className={styles.inquiryFormTitle}>Inquire</h4>
              <form onSubmit={handleInquirySubmit}>
                {user?.role === "buyer" ? (
                  <>
                    <textarea
                      placeholder="Your Message..."
                      value={inquiry.message}
                      onChange={(e) =>
                        setInquiry({ ...inquiry, message: e.target.value })
                      }
                      className={styles.inquiryTextarea}
                      required
                    />
                    <button
                      type="submit"
                      className={styles.inquirySubmitButton}
                      disabled={inquiryStatus.loading}
                    >
                      {inquiryStatus.loading ? "Sending..." : "Send Inquiry"}
                    </button>
                    {inquiryStatus.success && (
                      <p className={styles.inquirySuccessMessage}>
                        Inquiry sent!
                      </p>
                    )}
                  </>
                ) : (
                  <div className={styles.inquiryDisabledMessage}>
                    <p className={styles.inquiryDisabledText}>
                      {user
                        ? "Only buyers can send inquiries."
                        : "Please login as a buyer to send inquiries."}
                    </p>
                    {!user && (
                      <Link to="/login" className={styles.inquiryLoginButton}>
                        Login
                      </Link>
                    )}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Property additional details */}
        <div className={styles.additionalDetails}>
          <h3 className={styles.detailsTitle}>Property Details</h3>
          <div className={styles.detailsGrid}>
            {propertyDetails?.map((detail, i) => (
              <div key={i} className={styles.detailRow}>
                <span className={styles.detailValue}>{detail.label}</span>
                <span className={styles.detailValue}>{detail.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Simillar properties */}
        <section className={styles.similarSection}>
          <div className={styles.similarHeader}>
            <div>
              <h2 className={styles.similarTitle}>Similar Properties</h2>
              <p className={styles.similarSubtitle}>
                Listings you might like in {property.city}.
              </p>
            </div>

            <Link to="/properties" className={styles.similarAllLink}>
              All Listings <HiChevronRight />
            </Link>
          </div>

          <div className={styles.similarGrid}>
            {similarProperties.length > 0 ? (
              similarProperties
                .slice(0, 3)
                .map((p) => <PropertyCard key={property._id} property={p} />)
            ) : (
              <div className={styles.similarEmptyState}>
                No similar properties found in this location.
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default PropertyDetails;
