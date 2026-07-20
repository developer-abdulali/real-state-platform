import { useEffect, useState } from "react";
import { sellerDashboardStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import { BACKEND_API_URL } from "../../config";
import axios from "axios";
import {
  HiOutlineCheckCircle,
  HiOutlineDownload,
  HiOutlineEye,
  HiOutlineLibrary,
  HiOutlineSearch,
  HiOutlineUserGroup,
  HiPlus,
} from "react-icons/hi";
import { Link } from "react-router-dom";

const SellerDashboard = () => {
  const { token } = useAuthContext();

  const [stats, setStats] = useState({
    totalProperties: 0,
    activeListings: 0,
    soldProperties: 0,
    totalInquiries: 0,
    totalViews: 0,
  });

  const [properties, setProperties] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const statCards = [
    {
      title: "Total Views",
      value: stats.totalViews?.toLocaleString() || "0",
      icon: HiOutlineEye,
      color: "#0d6e59",
    },
    {
      title: "Active Leads",
      value: stats.totalInquiries?.toLocaleString() || "0",
      icon: HiOutlineUserGroup,
      color: "#0d6e59",
    },
    {
      title: "Live Listings",
      value: stats.activeListings?.toLocaleString() || "0",
      icon: HiOutlineLibrary,
      color: "#0d6e59",
    },
    {
      title: "Properties Sold",
      value: stats.soldProperties?.toLocaleString() || "0",
      icon: HiOutlineCheckCircle,
      color: "#0d6e59",
    },
  ];

  const filteredProperties = Array.isArray(properties)
    ? properties
        .filter(
          (p) =>
            p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.area.toLowerCase().includes(searchTerm.toLowerCase()),
        )
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    : [];

  // Delete particular property function
  const handleDelete = async (id) => {
    if (!window.confirm("Are your sure you want to delete this listing?"))
      return;

    try {
      const res = await axios.delete(`${BACKEND_API_URL}/api/property/${id}`, {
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

  // Update particular property status sell/sold function
  const handleStatusUpdate = async (id, currentStatus) => {
    const newStatus = currentStatus === "sold" ? "sale" : "sold";
    try {
      await axios.patch(
        `${BACKEND_API_URL}/api/property/${id}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setProperties(
        properties.map((p) => (p._id === id ? { ...p, status: newStatus } : p)),
      );
    } catch (err) {
      console.error("Failed to update property status", err);
      alert("Failed to update property status");
    } finally {
      setLoading(false);
    }
  };

  // Export data
  const handleExport = () => {
    const headers = ["Title", "Location", "Type", "Price", "Status", "Views"];
    const csvRows = properties.map((p) => [
      p.title,
      `${p.area}, ${p.city}`,
      p.propertyType,
      p.price,
      p.status,
      p.views || 0,
    ]);

    const csvContent = [headers, ...csvRows].map((e) => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "property_listings.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { statsRes, propRes, inqRes } = await Promise.all([
          await axios.get(`${BACKEND_API_URL}/api/property/seller/dashboard`, {
            headers: { Authorization: `Bearer ${token}` },
          }),

          await axios.get(`${BACKEND_API_URL}/api/property/my`, {
            headers: { Authorization: `Bearer ${token}` },
          }),

          await axios.get(`${BACKEND_API_URL}/api/inquiry/seller`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);
        setStats(statsRes.data.stats || statsRes.data);

        const props = Array.isArray(propRes.data)
          ? propRes.data
          : propRes.data.properties || [];

        setProperties(props);
        setInquiries(
          Array.isArray(inqRes.data.inquiries)
            ? inqRes.data.inquiries.slice(0, 3)
            : Array.isArray(inqRes.data)
              ? inqRes.data.slice(0, 3)
              : [],
        );
      } catch (err) {
        console.error("Failed to load seller dashboard stats:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [token]);

  if (loading)
    return (
      <div className="loader-full-page">
        <div className="loader"></div>
      </div>
    );

  return (
    <>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.headerTitle}>Seller Dashabord</h1>
          <p className={styles.headerSubtitle}>
            Manage your property portfolio and track performance.
          </p>
        </div>

        <div className={styles.headerActions}>
          <button onClick={handleExport} className={styles.exportButton}>
            <HiOutlineDownload size={20} /> Export
          </button>
          <Link to="/add-property" className={styles.addButton}>
            <HiPlus size={20} /> Add New
          </Link>
        </div>
      </div>

      {/* Stats grid */}
      <div className={styles.statsGrid}>
        {statCards.map((card, i) => (
          <div
            key={i}
            className={styles.statCard}
            style={{ "--card-color": card.color }}
          >
            <div className={styles.statIconWrapper}>
              <card.icon size={20} />
            </div>

            <div className={styles.statTitle}>{card.title}</div>
            <div className={styles.statValue}>{card.value}</div>
          </div>
        ))}
      </div>

      <div className={styles.listingsSection}>
        <div className={styles.listingsHeader}>
          <h2 className={styles.listingsTitle}>Property Listings</h2>
          <div className={styles.searchWrapper}>
            <HiOutlineSearch className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search listings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SellerDashboard;
