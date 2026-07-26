import { useNavigate, useParams } from "react-router-dom";
import { editPropertyStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import { HiUpload, HiX } from "react-icons/hi";

const EditProperty = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuthContext();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [newImagePreviews, setNewImagePreviews] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    city: "",
    area: "",
    pincode: "",
    propertyType: "flat",
    bhk: "",
    bathrooms: "",
    areaSize: "",
    furnishing: "unfurnished",
    status: "sale",
    amenities: [],
    securityDeposit: "",
    maintenance: "",
  });

  const commonAmenities = [
    "Parking",
    "Pool",
    "Gym",
    "Security",
    "Wifi",
    "Power Backup",
    "Club House",
    "Garden",
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAmenityChange = (amenity) => {
    setFormData((prev) => {
      const current = prev.amenities || [];
      if (current.includes(amenity)) {
        return { ...prev, amenities: current.filter((a) => a !== amenity) };
      } else {
        return { ...prev, amenities: [...current, amenity] };
      }
    });
  };

  const handeNewImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (existingImages.length + newImages.length + files.length > 10) {
      setError("Total images cannot exceed 10");
      return;
    }

    setNewImages((prev) => [...prev, ...files]);
    const previews = files.map((file) => URL.createObjectURL(file));
    setNewImagePreviews((prev) => [...prev, ...previews]);
  };

  const removeExistingImg = (url) => {
    setExistingImages(existingImages.filter((img) => img !== url));
  };

  const removeNewImg = (index) => {
    setNewImages(newImages.filter((_, i) => i !== index));
    setNewImagePreviews(newImagePreviews.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (key === "amenities") {
        data.append("amenities", JSON.stringify(formData[key]));
      } else if (key === "securityDeposit" || key === "maintenance") {
        data.append(key, formData[key] || 0);
      } else {
        data.append(key, formData[key]);
      }
    });

    data.append("existingImages", JSON.stringify(existingImages));
    newImages.forEach((img) => data.append("images", img));

    try {
      await axios.put(`${BACKEND_API_URL}/property/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate("/dashboard");
    } catch (err) {
      console.log("Failed to update property", err);
      setError(err.response?.data?.message || "Failed to update property");
      setSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchProperties = async (id) => {
      try {
        const res = await axios.get(`${BACKEND_API_URL}/property/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const p = res.data.property;

        setFormData({
          title: p.title || "",
          description: p.description || "",
          price: p.price || "",
          city: p.city || "",
          area: p.area || "",
          pincode: p.pincode || "",
          propertyType: p.propertyType || "flat",
          bhk: p.bhk || "",
          bathrooms: p.bathrooms || "",
          areaSize: p.areaSize || "",
          furnishing: p.furnishing || "unfurnished",
          status: p.status || "sale",
          amenities: p.amenities || [],
          securityDeposit: p.securityDeposit || "",
          maintenance: p.maintenance || "",
        });

        setExistingImages(p.images || []);
      } catch (err) {
        console.error("Failed to load your properties:", err);
        setError("Failed to load your properties.");
      } finally {
        setLoading(false);
      }
    };

    fetchProperties(id);
  }, [id, token]);

  if (loading)
    return (
      <div className="loader-full-page">
        <div className="loader" />
      </div>
    );

  return (
    <div className={styles.pageContainer}>
      <div className={styles.innerContainer}>
        <div className={styles.headerWrapper}>
          <h1 className={styles.pageTitle}>Edit Property</h1>
          <p className={styles.subheading}>
            Update your property details and manage images.
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.formContainer}>
          {error && (
            <div
              style={{
                padding: "1rem",
                background: "#fee2e2",
                color: "#dc2626",
                borderRadius: "0.75rem",
                marginBottom: "2rem",
              }}
            >
              {error}
            </div>
          )}

          <div className={styles.section}>

            <div className={styles.sectionHeader}>
              <div className={styles.sectionIndicator}></div>
              <h3 className={styles.sectionTitle}>Content & Description</h3>
            </div>

            <div className={styles.sectionContent}>
              <div>
                <label className={styles.label}>Property Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Luxury Apartment in Downtown"
                  className={styles.input}
                  required
                />
              </div>

              {/* Detailed Description */}
              <div>
                <label className={styles.label}>Detailed Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the property highlights..."
                  className={`${styles.input} ${styles.textarea}`}
                  required
                />
              </div>
            </div>
          </div>

          <div className={styles.twoColumnGrid}>
            {/* Section 2: Property Details */}
            <div>
              <div className={styles.sectionHeader}>
                <div className={styles.sectionIndicator}></div>
                <h3 className={styles.sectionTitle}>Property Details</h3>
              </div>
              <div className={styles.sectionContent}>
                <div>
                  <label className={styles.label}>Property Type</label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleInputChange}
                    className={styles.select}
                  >
                    <option value="flat">Flat/Apartment</option>
                    <option value="villa">Independent House/Villa</option>
                    <option value="penthouse">Penthouse</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>
                <div className={styles.threeColumnGrid}>
                  <div>
                    <label className={styles.label}>BHK</label>
                    <input
                      type="number"
                      name="bhk"
                      value={formData.bhk}
                      onChange={handleInputChange}
                      placeholder="e.g. 3"
                      className={styles.input}
                    />
                  </div>
                  <div>
                    <label className={styles.label}>Bathrooms</label>
                    <input
                      type="number"
                      name="bathrooms"
                      value={formData.bathrooms || ""}
                      onChange={handleInputChange}
                      placeholder="e.g. 2"
                      className={styles.input}
                    />
                  </div>
                  <div>
                    <label className={styles.label}>Area (Sq.Ft)</label>
                    <input
                      type="number"
                      name="areaSize"
                      value={formData.areaSize}
                      onChange={handleInputChange}
                      placeholder="e.g. 1500"
                      className={styles.input}
                      required
                    />
                  </div>
                </div>
                <div className={styles.twoColumnGridInner}>
                  <div>
                    <label className={styles.label}>Furnishing</label>
                    <select
                      name="furnishing"
                      value={formData.furnishing}
                      onChange={handleInputChange}
                      className={styles.select}
                    >
                      <option value="unfurnished">Unfurnished</option>
                      <option value="semi-furnished">Semi-Furnished</option>
                      <option value="furnished">Fully Furnished</option>
                    </select>
                  </div>
                  <div>
                    <label className={styles.label}>Listing Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className={styles.select}
                    >
                      <option value="sale">For Sale</option>
                      <option value="sold">Sold</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3: Pricing & Location */}
            <div>
              <div className={styles.sectionHeader}>
                <div className={styles.sectionIndicator}></div>
                <h3 className={styles.sectionTitle}>Pricing & Location</h3>
              </div>
              <div className={styles.sectionContent}>
                <div>
                  <label className={styles.label}>Price (Rs)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="e.g. 5000000"
                    className={styles.input}
                    required
                  />
                </div>

                <div className={styles.twoColumnGridInner}>
                  <div>
                    <label className={styles.label}>City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="e.g. Islamabad"
                      className={styles.input}
                      required
                    />
                  </div>
                  <div>
                    <label className={styles.label}>Pincode</label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      placeholder="e.g. 400001"
                      className={styles.input}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className={styles.label}>Specific Area</label>
                  <input
                    type="text"
                    name="area"
                    value={formData.area}
                    onChange={handleInputChange}
                    placeholder="e.g. G7/1"
                    className={styles.input}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIndicator}></div>
              <h3 className={styles.sectionTitle}>Amenities</h3>
            </div>

            <div className={styles.amenitiesGrid}>
              {commonAmenities.map((amenity, i) => (
                <label
                  key={i}
                  className={styles.amenityLabel(
                    formData.amenities.includes(amenity),
                  )}
                >
                  <input
                    type="checkbox"
                    checked={formData.amenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                    className={styles.amenityCheckbox}
                  />
                  <span
                    className={styles.amenityText(
                      formData.amenities.includes(amenity),
                    )}
                  >
                    {amenity}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Section 5: Image Management */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIndicator}></div>
              <h3 className={styles.sectionTitle}>Image Management</h3>
            </div>

            <div className={styles.imageGrid}>
              {/* Existing Images */}
              {existingImages.map((src, i) => (
                <div key={`existing-${i}`} className={styles.imageCard}>
                  <img
                    src={src}
                    alt="Existing"
                    className={styles.imageCardImg}
                  />
                  <button
                    type="button"
                    onClick={() => removeExistingImg(src)}
                    className={styles.removeImageBtn}
                  >
                    <HiX size={12} />
                  </button>
                  <div className={styles.imageBadgeExisting}>EXISTING</div>
                </div>
              ))}

              {/* New Image Previews */}
              {newImagePreviews.map((src, i) => (
                <div key={`new-${i}`} className={styles.imageCardNew}>
                  <img
                    src={src}
                    alt="New Preview"
                    className={styles.imageCardImg}
                  />
                  <button
                    type="button"
                    onClick={() => removeNewImg(i)}
                    className={styles.removeImageBtn}
                  >
                    <HiX size={12} />
                  </button>
                  <div className={styles.imageBadgeNew}>NEW</div>
                </div>
              ))}

              {/* Upload Button overlay */}
              {existingImages.length + newImages.length < 10 && (
                <div className={styles.uploadCard}>
                  <input
                    type="file"
                    multiple
                    onChange={handeNewImageChange}
                    className={styles.uploadInput}
                    accept="image/*"
                  />
                  <HiUpload size={22} color="#64748b" />
                  <span className={styles.uploadText}>Add Image</span>
                </div>
              )}
            </div>
          </div>

          <div className={styles.formActions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={() => navigate("/dashboard")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={submitting}
            >
              {loading ? "Updating..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProperty;
