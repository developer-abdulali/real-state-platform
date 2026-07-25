import {
  HiArrowsExpand,
  HiEye,
  HiHeart,
  HiLocationMarker,
  HiOutlineHeart,
  HiOutlineHome,
  HiOutlineUserGroup,
  HiShieldCheck,
} from "react-icons/hi";
import { Link, useNavigate } from "react-router-dom";
import { propertyCardStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";

const PropertyCard = ({
  property,
  renderActions,
  isWishlisted,
  onToggleWishlist,
  showWishlistButton = true,
}) => {
  const navigate = useNavigate();
  const { user } = useAuthContext();

  if (!property) return null;

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      navigate("/login");
      return;
    }

    if (onToggleWishlist) {
      onToggleWishlist(property._id);
    }
  };

  const formattedPrice = new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(property.price);

  const statusBadgeClass = styles.badgeStatus(property.status);

  return (
    <div className={styles.card}>
      <Link to={`/property/${property._id}`} className={styles.link}>
        <div className={styles.imageSection}>
          <img
            src={property.images[0]}
            alt={property.title}
            className={styles.image}
          />

          {/* Top badges */}
          <div className={styles.topBadges}>
            <div className={styles.badgesLeft}>
              {renderActions ? (
                <span className={statusBadgeClass}>
                  {property.status === "sale" ? "available" : property.status}
                </span>
              ) : (
                <span className={styles.badgeNew}>New</span>
              )}
              <span className={styles.badgeVerified}>
                <HiShieldCheck size={14} /> Verified
              </span>
            </div>

            {showWishlistButton && (!user || user.role === "buyer") && (
              <button
                className={styles.wishlistButton(isWishlisted)}
                onClick={handleWishlistClick}
              >
                {isWishlisted ? (
                  <HiHeart size={20} />
                ) : (
                  <HiOutlineHeart size={20} />
                )}
              </button>
            )}

            {/* {(!user || user.role === "buyer") && (
              <button
                className={styles.wishlistButton(isWishlisted)}
                onClick={handleWishlistClick}
              >
                {isWishlisted ? (
                  <HiHeart size={20} />
                ) : (
                  <HiOutlineHeart size={20} />
                )}
              </button>
            )} */}
          </div>

          <div className={styles.priceOverlay}>
            <h3 className={styles.price}>{formattedPrice}</h3>
          </div>
        </div>

        <div className={styles.content}>
          <div className="flex items-center justify-between">
            <span className={styles.propertyType}>{property.propertyType}</span>
            {property.views !== undefined && (
              <div className={styles.views}>
                <HiEye size={16} /> {property.views}
              </div>
            )}
          </div>

          <h4 className={styles.title}>{property.title}</h4>

          <div className={styles.location}>
            <HiLocationMarker className={styles.locationIcon} />
            <span className="whitespace-nowrap overflow-hidden text-ellipsis">
              {property.area}, {property.city}
            </span>
          </div>

          {/* Commercial properties */}
          <div className={styles.specsGrid}>
            {property.propertyType?.toLowerCase() === "commercial" ? (
              <>
                <div className={styles.specItem}>
                  <div className={styles.specIcon}>
                    <HiOutlineHome size={20} />
                  </div>
                  <div className={styles.specValue}>{property.status}</div>
                  <div className={styles.specLabel}>Type</div>
                </div>
                <div className={`${styles.specItem} ${styles.specDivider}`}>
                  <div className={styles.specIcon}>
                    <HiArrowsExpand size={20} />
                  </div>
                  <div className={styles.specValue}>{property.areaSize}</div>
                  <div className={styles.specLabel}>Sq Ft</div>
                </div>
                <div className={styles.specItem}>
                  <div className={styles.specIcon}>
                    <HiShieldCheck size={20} />
                  </div>
                  <div className={styles.specValue}>OK</div>
                  <div className={styles.specLabel}>Legal</div>
                </div>
              </>
            ) : (
              <>
                <div className={styles.specItem}>
                  <div className={styles.specIcon}>
                    <HiOutlineHome size={20} />
                  </div>
                  <div className={styles.specValue}>{property.bhk}</div>
                  <div className={styles.specLabel}>Beds</div>
                </div>
                <div className={`${styles.specItem} ${styles.specDivider}`}>
                  <div className={styles.specIcon}>
                    <HiOutlineUserGroup size={20} />
                  </div>
                  <div className={styles.specValue}>
                    {property.bathrooms ||
                      Math.max(1, parseInt(property.bhk) - 1 || 0)}
                  </div>
                  <div className={styles.specLabel}>Baths</div>
                </div>
                <div className={styles.specItem}>
                  <div className={styles.specIcon}>
                    <HiArrowsExpand size={20} />
                  </div>
                  <div className={styles.specValue}>{property.areaSize}</div>
                  <div className={styles.specLabel}>Sq Ft</div>
                </div>
              </>
            )}
          </div>

          {/* View details actions */}
          {!renderActions && (
            <div className={styles.viewDetailsButton}>
              <button className={styles.viewDetailsBtn}>View Details</button>
            </div>
          )}
        </div>
      </Link>

      {renderActions && (
        <div
          className={styles.actionsContainer}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          onMouseDown={(e) => e.stopPropagation()}
        >
          {renderActions(property)}
        </div>
      )}
    </div>
  );
};

export default PropertyCard;
