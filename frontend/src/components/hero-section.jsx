import { useState } from "react";
import {
  HiHome,
  HiLocationMarker,
  HiSearch,
  HiShieldCheck,
} from "react-icons/hi";
import banner from "../assets/bannerimage.png";
import { landingPageStyles as styles } from "../assets/dummyStyles";

import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState(null);
  const [propertyType, setPropertyType] = useState("Select Type");

  const handleSubmit = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();
    if (searchTerm) params.append("city", searchTerm);
    if (propertyType !== "Select Type") params.append("type", propertyType);
    navigate(`/properties?${params.toString()}`);
  };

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

          <div className={styles.searchDivider}></div>
          <div className={styles.searchField}>
            <div className={styles.textPrimary}>
              <HiHome size={26} />
            </div>
            <div className={styles.flexCol}>
              <label className={styles.labelSmall}>Property Type</label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className={`${styles.inputTransparent} cursor-pointer`}
              >
                <option value="Select Type">Select Type</option>
                <option value="flat">Flat/Apartment</option>
                <option value="villa">Villa/House</option>
                <option value="penthouse">Penthouse</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>
          </div>
          <button type="submit" className={styles.searchButton}>
            <HiSearch size={22} /> Search
          </button>
        </form>

        {/* Stats */}
        <div className={styles.statsContainer}>
          <div className={styles.statItemFlex}>
            <h3 className={styles.statNumber}>12k+</h3>
            <p className={styles.statLabel}>Ready Properties</p>
          </div>
          <div className={styles.statItemBorder}>
            <h3 className={styles.statNumber}>500+</h3>
            <p className={styles.statLabel}>Agent Network</p>
          </div>
          <div className={styles.statItemBorder}>
            <h3 className={styles.statNumber}>4.9/5</h3>
            <p className={styles.statLabel}>Users Ratings</p>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className={styles.heroImageContainer}>
        <div className={styles.imageWrapper}>
          <img src={banner} alt="banner" className={styles.heroImage} />

          <div className={styles.verifiedBadge}>
            <div className={styles.badgeIconWrapper}>
              <HiShieldCheck size={24} className="text-primary" />
            </div>
            <div>
              <h4 className={styles.badgeTitle}>Verified Listing</h4>
              <p className={styles.badgeText}>
                Inspected by our professional team
              </p>
            </div>
            <span className={styles.preApproved}>Pre-Approved</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
