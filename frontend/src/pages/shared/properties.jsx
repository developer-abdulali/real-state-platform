import {
  HiAdjustments,
  HiFilter,
  HiSearch,
  HiViewGrid,
  HiViewList,
  HiX,
} from "react-icons/hi";
import { propertiesStyles as styles } from "../../assets/dummyStyles";
import Navbar from "../../components/navigation/navbar";
import { useAuthContext } from "../../context/authContext";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import PropertyCard from "../../components/property/property-card";

const Properties = () => {
  const { user, token } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();

  const [properties, setProperties] = useState([]);
  const [wishlistedIds, setWishlistedIds] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState("grid");

  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [filters, setFilters] = useState({
    city: "",
    propertyType: [],
    bhk: "",
    maxPrice: 100000000,
    amenities: [],
    furnishing: [],
    sort: "latest",
  });

  const propertyTypes = [
    { label: "Flat/Apartment", value: "flat" },
    { label: "Independent House/Villa", value: "villa" },
    { label: "Penthouse", value: "penthouse" },
    { label: "Commercial", value: "commercial" },
  ];

  const fetchWishlist = async () => {
    try {
      const res = await axios.get(`${BACKEND_API_URL}/wishlist`, {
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
  };

  const handleToggleWishlist = async (propertyId) => {
    try {
      const isWishlisted = wishlistedIds.includes(propertyId);

      if (isWishlisted) {
        await axios.delete(`${BACKEND_API_URL}/wishlist/${propertyId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setWishlistedIds((prev) => prev.filter((id) => id !== propertyId));
      } else {
        await axios.post(
          `${BACKEND_API_URL}/wishlist/${propertyId}`,
          {},
          { headers: { Authorization: `Bearer ${token}` } },
        );

        setWishlistedIds((prev) => [...prev, propertyId]);
      }
    } catch (err) {
      console.error("Failed to toggle wishlist:", err);
    }
  };

  const fetchProperties = async (currentFilters) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (currentFilters.city) params.append("city", currentFilters.city);
      if (currentFilters.propertyType.length > 0)
        params.append("propertyType", currentFilters.propertyType.join(","));
      if (currentFilters.bhk) params.append("bhk", currentFilters.bhk);
      if (currentFilters.maxPrice)
        params.append("maxPrice", currentFilters.maxPrice);
      if (currentFilters.furnishing && currentFilters.furnishing.length > 0)
        params.append("furnishing", currentFilters.furnishing.join(","));
      if (currentFilters.sort) params.append("sort", currentFilters.sort);

      const res = await axios.get(
        `${BACKEND_API_URL}/property?${params.toString()}`,
      );
      setProperties(res.data.properties);
      setError(null);
    } catch (err) {
      setError("Failed to load properties. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const fetchTimer = useRef(null);

  // For filter fetching timer
  const debouncedFetch = (updatedFilters) => {
    if (fetchTimer.current) clearTimeout(fetchTimer.current);
    fetchTimer.current = setTimeout(() => {
      fetchProperties(updatedFilters);
    }, 500);
  };

  const handleCheckboxChange = (category, value) => {
    const current = [...(filters[category] || [])];
    const index = current.indexOf(value);
    if (index === -1) {
      current.push(value);
    } else {
      current.splice(index, 1);
    }
    const updatedFilters = { ...filters, [category]: current };
    setFilters(updatedFilters);
    fetchProperties(updatedFilters);
  };

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    const updatedFilters = { ...filters, maxPrice: value };
    setFilters(updatedFilters);
    debouncedFetch(updatedFilters);
  };

  const handleBhkSelect = (value) => {
    const updatedFilters = {
      ...filters,
      bhk: filters.bhk === value ? "" : value,
    };
    setFilters(updatedFilters);
    fetchProperties(updatedFilters);
  };

  const handleSortChange = (e) => {
    const newSort = e.target.value;
    const updatedFilters = { ...filters, sort: newSort };
    setFilters(updatedFilters);
    fetchProperties(updatedFilters);
  };

  // const applyFilters = () => {
  //   if (fetchTimer.current) clearTimeout(fetchTimer.current);
  //   fetchProperties(filters);
  // };

  const resetFilters = () => {
    if (fetchTimer.current) clearTimeout(fetchTimer.current);
    const reset = {
      city: "",
      propertyType: [],
      bhk: "",
      maxPrice: 100000000,
      amenities: [],
      furnishing: [],
      sort: "latest",
    };
    setFilters(reset);
    navigate("/properties");
    fetchProperties(reset);
  };

  const bhkOptions = ["1", "2", "3", "4", "5+"];

  const furnishingOptions = [
    { label: "Furnished", value: "furnished" },
    { label: "Semi-Furnished", value: "semi-furnished" },
    { label: "Unfurnished", value: "unfurnished" },
  ];

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const city = queryParams.get("city") || "";
    const type = queryParams.get("type") || "";
    const bhk = queryParams.get("bhk") || "";

    const initialFilters = {
      ...filters,
      city,
      propertyType: type ? [type] : [],
      bhk,
    };

    setFilters(initialFilters);
    fetchProperties(initialFilters);

    if (user) fetchWishlist();
  }, [user, location.search]);

  return (
    <div className={styles.pageContainer}>
      <Navbar />

      <div className={styles.container}>
        <div className={styles.mobileFilterButtonWrapper}>
          <button
            onClick={() => setShowMobileFilters(true)}
            className={styles.mobileFilterButton}
          >
            <HiFilter /> Show Filters & Search
          </button>
        </div>

        <div className={styles.layout}>
          <aside
            className={`${styles.sidebar} ${showMobileFilters ? styles.sidebarVisible : styles.sidebarHidden}`}
          >
            <div className={styles.sidebarHeader}>
              <div className={styles.sidebarTitleWrapper}>
                <HiFilter className={styles.sidebarTitleIcon} />
                <h2 className={styles.sidebarTitle}>Filters</h2>
              </div>
              
              {/* Reset button */}
              <div className={styles.sidebarHeaderActions}>
                <button className={styles.resetButton} onClick={resetFilters}>
                  Reset
                </button>
                <button
                  className={styles.resetButton}
                  onClick={() => setShowMobileFilters(false)}
                >
                  <HiX />
                </button>
              </div>
            </div>

            <div className={styles.filtersScrollArea}>
              <div className={styles.filterSection}>
                <label className={styles.filterLabel}>Location</label>
                <div className={styles.searchInputWrapper}>
                  <HiSearch className={styles.searchIcon} />
                  <input
                    type="text"
                    placeholder="Search by city..."
                    value={filters.city}
                    onChange={(e) => {
                      const updatedFilters = {
                        ...filters,
                        city: e.target.value,
                      };
                      setFilters(updatedFilters);
                      debouncedFetch(updatedFilters);
                    }}
                    className={styles.searchInput}
                  />
                </div>
              </div>

              {/* Price Range */}
              <div className={styles.filterSection}>
                <div className={styles.priceHeader}>
                  <label className={styles.filterLabel}>Price Range</label>
                  <span className={styles.priceValue}>
                    {filters.maxPrice >= 10000000
                      ? `RS:${(filters.maxPrice / 10000000).toFixed(2)} Cr`
                      : `RS:${(filters.maxPrice / 100000).toFixed(1)} L`}
                  </span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="100000000"
                  step="500000"
                  value={filters.maxPrice}
                  onChange={handlePriceChange}
                  className={styles.priceSlider}
                />
                <div className={styles.priceLabels}>
                  <span>RS 1L</span>
                  <span>RS 10Cr</span>
                </div>
              </div>

              {/* Property type */}
              <div className={styles.filterSection}>
                <label className={styles.filterLabel}>Property Type</label>
                <div className={styles.checkboxGroup}>
                  {propertyTypes.map((type) => (
                    <label key={type.value} className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        checked={filters.propertyType.includes(type.value)}
                        onChange={() =>
                          handleCheckboxChange("propertyType", type.value)
                        }
                        className={styles.checkbox}
                      />
                      {type.label}
                    </label>
                  ))}
                </div>
              </div>

              {/* BHK */}
              <div className={styles.filterSection}>
                <label className={styles.filterLabel}>BHK (Bedrooms)</label>
                <div className={styles.bhkGroup}>
                  {bhkOptions?.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleBhkSelect(option)}
                      className={`${styles.bhkButton} ${filters.bhk === option ? styles.bhkButtonActive : styles.bhkButtonInactive}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.filterSection}>
                <label className={styles.filterLabel}>Furnishing</label>
                <div className={styles.checkboxGroup}>
                  {furnishingOptions.map((option) => (
                    <label key={option.value} className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        checked={filters.furnishing?.includes(option.value)}
                        onChange={() => {
                          handleCheckboxChange("furnishing", option.value);
                        }}
                        className={styles.checkbox}
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className={styles.mainContent}>
            <div className={styles.contentHeader}>
              <div>
                <span className={styles.resultCount}>
                  Showing{" "}
                  <strong className={styles.resultCountStrong}>
                    {loading ? "..." : properties.length} properties
                  </strong>
                </span>
              </div>

              <div className={styles.headerControls}>
                <div className={styles.viewModeToggle}>
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`${styles.viewModeButton} ${viewMode === "grid" ? styles.viewModeActive : styles.viewModeInactive}`}
                  >
                    <HiViewGrid size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`${styles.viewModeButton} ${viewMode === "list" ? styles.viewModeActive : styles.viewModeInactive}`}
                  >
                    <HiViewList size={20} />
                  </button>
                </div>

                <div className={styles.sortControl}>
                  <span className={styles.sortLabel}>Sort:</span>

                  <select
                    value={filters.sort}
                    onChange={handleSortChange}
                    className={styles.sortSelect}
                  >
                    <option value="latest">Latest</option>
                    <option value="priceLow">Price: Low to High</option>
                    <option value="priceHigh">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Property Grid */}
            {loading ? (
              <div className={styles.skeletonGrid}>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className={styles.skeletonCard}></div>
                ))}
              </div>
            ) : error ? (
              <div className={styles.errorContainer}>
                <HiX size={48} className={styles.errorIcon} />
                <h3 className={styles.errorTitle}>{error}</h3>
                <button
                  className={styles.errorButton}
                  onClick={() => fetchProperties(filters)}
                >
                  Try Again
                </button>
              </div>
            ) : properties.length === 0 ? (
              <div className={styles.emptyContainer}>
                <div className={styles.emptyIconWrapper}>
                  <HiAdjustments size={32} className={styles.emptyIcon} />
                </div>
                <h2 className={styles.emptyTitle}>No properties found</h2>
                <p className={styles.emptyText}>Broaden your search criteria</p>
              </div>
            ) : (
              <div
                className={`${styles.propertyList} ${viewMode === "grid" ? styles.propertyListGrid : styles.propertyListList}`}
              >
                {properties
                  ?.filter((p) => p)
                  .map((p) => (
                    <PropertyCard
                      key={p._id}
                      property={p}
                      isWishlisted={wishlistedIds.includes(String(p._id))}
                      onToggleWishlist={handleToggleWishlist}
                    />
                  ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {showMobileFilters && (
        <div
          onClick={() => setShowMobileFilters(false)}
          className={styles.mobileOverlay}
        />
      )}
    </div>
  );
};

export default Properties;
