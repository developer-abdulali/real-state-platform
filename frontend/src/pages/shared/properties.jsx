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
import { useCallback, useEffect, useRef, useState } from "react";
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

  const getFiltersFromParams = (search) => {
    const params = new URLSearchParams(search);
    const typeParam = params.get("propertyType") || params.get("type");
    let propertyType = [];
    if (typeParam) {
      propertyType = typeParam
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => {
          if (t === "apartment") return "flat";
          if (t === "house") return "villa";
          return t;
        });
    }

    return {
      city: params.get("city") || "",
      propertyType: Array.from(new Set(propertyType)),
      bhk: params.get("bhk") || "",
      maxPrice: params.get("maxPrice") ? Number(params.get("maxPrice")) : 100000000,
      amenities: params.get("amenities") ? params.get("amenities").split(",").filter(Boolean) : [],
      furnishing: params.get("furnishing") ? params.get("furnishing").split(",").filter(Boolean) : [],
      sort: params.get("sort") || "latest",
    };
  };

  const [filters, setFilters] = useState(() =>
    getFiltersFromParams(location.search),
  );

  const hasActiveFilters =
    filters.city !== "" ||
    filters.propertyType.length > 0 ||
    filters.bhk !== "" ||
    filters.maxPrice < 100000000 ||
    filters.amenities.length > 0 ||
    filters.furnishing.length > 0 ||
    filters.sort !== "latest";

  const propertyTypes = [
    { label: "Flat/Apartment", value: "flat" },
    { label: "Independent House/Villa", value: "villa" },
    { label: "Penthouse", value: "penthouse" },
    { label: "Commercial", value: "commercial" },
  ];

  const fetchWishlist = useCallback(async () => {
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
  }, [token]);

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
      if (currentFilters.propertyType && currentFilters.propertyType.length > 0)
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

  const updateUrlAndFetch = (updatedFilters) => {
    const params = new URLSearchParams();
    if (updatedFilters.city) params.append("city", updatedFilters.city);
    if (updatedFilters.propertyType && updatedFilters.propertyType.length > 0)
      params.append("propertyType", updatedFilters.propertyType.join(","));
    if (updatedFilters.bhk) params.append("bhk", updatedFilters.bhk);
    if (updatedFilters.maxPrice && updatedFilters.maxPrice < 100000000)
      params.append("maxPrice", updatedFilters.maxPrice);
    if (updatedFilters.furnishing && updatedFilters.furnishing.length > 0)
      params.append("furnishing", updatedFilters.furnishing.join(","));
    if (updatedFilters.sort && updatedFilters.sort !== "latest")
      params.append("sort", updatedFilters.sort);

    const queryString = params.toString();
    navigate(queryString ? `/properties?${queryString}` : "/properties", {
      replace: true,
    });
  };

  // For filter fetching timer
  const debouncedFetch = (updatedFilters) => {
    if (fetchTimer.current) clearTimeout(fetchTimer.current);
    fetchTimer.current = setTimeout(() => {
      updateUrlAndFetch(updatedFilters);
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
    updateUrlAndFetch(updatedFilters);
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
    updateUrlAndFetch(updatedFilters);
  };

  const handleSortChange = (e) => {
    const newSort = e.target.value;
    const updatedFilters = { ...filters, sort: newSort };
    setFilters(updatedFilters);
    updateUrlAndFetch(updatedFilters);
  };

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
    navigate("/properties", { replace: true });
    fetchProperties(reset);
  };

  const bhkOptions = ["1", "2", "3", "4", "5+"];

  const furnishingOptions = [
    { label: "Furnished", value: "furnished" },
    { label: "Semi-Furnished", value: "semi-furnished" },
    { label: "Unfurnished", value: "unfurnished" },
  ];

  useEffect(() => {
    const paramsFilters = getFiltersFromParams(location.search);
    setFilters(paramsFilters);
    fetchProperties(paramsFilters);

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

              {hasActiveFilters && (
                <button className={styles.resetButton} onClick={resetFilters}>
                  Reset
                </button>
              )}
              <div className={styles.sidebarHeaderActions}>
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
                    {loading ? (
                      <span className="inline-flex items-center gap-1.5 text-primary">
                        <span className="loader w-3.5 h-3.5 border-2 border-primary-light border-b-primary rounded-full animate-spin inline-block"></span>
                        Loading...
                      </span>
                    ) : (
                      `${properties.length} properties`
                    )}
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
                  <div key={i} className={styles.skeletonCard}>
                    <div className="h-[220px] bg-slate-200 w-full relative">
                      <div className="absolute top-4 left-4 h-6 w-20 bg-slate-300 rounded-full"></div>
                      <div className="absolute bottom-3 left-4 h-7 w-32 bg-slate-300 rounded-lg"></div>
                    </div>
                    <div className="p-5 flex flex-col flex-1 justify-between gap-3">
                      <div className="flex justify-between items-center">
                        <div className="h-4 w-24 bg-slate-200 rounded"></div>
                        <div className="h-4 w-12 bg-slate-200 rounded"></div>
                      </div>
                      <div className="h-5 w-3/4 bg-slate-200 rounded"></div>
                      <div className="h-4 w-1/2 bg-slate-200 rounded"></div>
                      <div className="grid grid-cols-3 gap-2 py-3 border-t border-slate-100 mt-auto">
                        <div className="h-8 bg-slate-100 rounded"></div>
                        <div className="h-8 bg-slate-100 rounded"></div>
                        <div className="h-8 bg-slate-100 rounded"></div>
                      </div>
                      <div className="h-10 bg-slate-200 rounded-xl w-full mt-2"></div>
                    </div>
                  </div>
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
