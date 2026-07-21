import { useNavigate } from "react-router-dom";
import { addPropertyStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import { useState } from "react";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import { HiUpload, HiX } from "react-icons/hi";

const AddProperty = () => {
  const { token } = useAuthContext();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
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

  const handleAmenityChange = (amenity) => {
    setFormData((prev) => {
      const current = prev.amenities || [];
      if (current.includes(amenity)) {
        return {
          ...prev,
          amenities: current.filter((a) => a !== amenity),
        };
      } else {
        return { ...prev, amenities: [...current, amenity] };
      }
    });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Image handle
  const handleImgChange = (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 10) {
      setError("You can only upload upto 10 images.");
      return;
    }

    setImages((prev) => [...prev, ...files]);
    const previews = files.map((file) => URL.createObjectURL(file));
    setImagePreviews((prev) => [...prev, ...previews]);
  };

  // Remove image
  const removeImg = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit and create new listings
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      if (key === "amentites") {
        formData[key].forEach((a) => data.append("amentities", a));
      } else {
        data.append(key, formData[key]);
      }
    });
    images.forEach((img) => data.append("images", img));

    try {
      const res = await axios.post(`${BACKEND_API_URL}/api/property`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add property");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.outerContainer}>
      <div className={styles.innerContainer}>
        <div className={styles.header}>
          <h1 className={styles.heading}>List Your Property</h1>
          <p className={styles.subheading}>
            Fill in the details blow to reach thousands of potential buyers.
          </p>
        </div>

        <form className={styles.from} onSubmit={handleSubmit}>
          {error && <div className={styles.error}>{error}</div>}
          {/* Content & Description */}
          <div className={styles.section}>
            <div
              className={`${styles.sectionHeader} ${styles.sectionHeaderLargeMargin}`}
            >
              <div className={styles.sectionBar}></div>
              <h3 className={styles.sectionTitle}>Content & Description</h3>
            </div>

            <div className={styles.contentGroupLarge}>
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
            <div>
              <div
                className={`${styles.sectionHeader} ${styles.sectionHeaderSmallMargin}`}
              >
                <div className={styles.sectionBar}></div>
                <h3 className={styles.sectionTitle}>Property Details</h3>
              </div>

              <div className={styles.contentGroupMedium}>
                <div>
                  <label className={styles.labelSmallMargin}>
                    Property Type
                  </label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleInputChange}
                    className={`${styles.input} ${styles.select}`}
                  >
                    <option value="flat">Flat/Apartment</option>
                    <option value="villa">Independent House/Villa</option>
                    <option value="penthouse">Penthouse</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>

                <div className={styles.gridThreeCol}>
                  <div>
                    <label className={styles.labelSmallMargin}>BHK</label>
                    <input
                      type="number"
                      name="bhk"
                      value={formData.bhk}
                      onChange={handleInputChange}
                      placeholder="e.g. 3"
                      className={styles.input}
                      required
                    />
                  </div>
                  <div>
                    <label className={styles.labelSmallMargin}>Bathrooms</label>
                    <input
                      type="number"
                      name="bathrooms"
                      value={formData.bathrooms || ""}
                      onChange={handleInputChange}
                      placeholder="e.g. 2"
                      className={styles.input}
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="title" className={styles.labelSmallMargin}>
                      Area (Sq.Ft)
                    </label>
                    <input
                      type="number"
                      name="areaSize"
                      value={formData.areaSize}
                      onChange={handleInputChange}
                      placeholder="e.g. 1600"
                      className={styles.input}
                      required
                    />
                  </div>
                </div>

                <div className={styles.gridTwoCol}>
                  <div>
                    <label className={styles.labelSmallMargin}>
                      Furnishing
                    </label>
                    <select
                      name="furnishing"
                      value={formData.furnishing}
                      onChange={handleInputChange}
                      className={`${styles.input} ${styles.select}`}
                    >
                      <option value="unfurnished">Unfurnished</option>
                      <option value="semi-furnished">Semi-Furnished</option>
                      <option value="furnished">Fully Furnished</option>
                    </select>
                  </div>

                  <div>
                    <label className={styles.labelSmallMargin}>
                      Listing Status
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className={`${styles.input} ${styles.select}`}
                    >
                      <option value="sale">For Sale</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div
                    className={`${styles.sectionHeader} ${styles.sectionHeaderSmallMargin}`}
                  >
                    <div className={styles.sectionBar}></div>
                    <h3 className={styles.sectionTitle}>Pricing & Location</h3>
                  </div>
                  <div className={styles.contentGroupSmall}>
                    <label className={styles.labelSmallMargin}>
                      Price (Rs)
                    </label>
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
                </div>
                <div className={styles.gridThreeCol}>
                  <div>
                    <label className={styles.labelSmallMargin}>City</label>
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
                    <label className={styles.labelSmallMargin}>Pin Code</label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      placeholder="e.g. 44880"
                      className={styles.input}
                      required
                    />
                  </div>
                  <div>
                    <label className={styles.labelSmallMargin}>
                      Specific Area
                    </label>
                    <input
                      type="text"
                      name="area"
                      value={formData.area}
                      onChange={handleInputChange}
                      placeholder="e.g. F6"
                      className={styles.input}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Amenities */}
          <div className={styles.section}>
            <div
              className={`${styles.sectionHeader} ${styles.sectionHeaderSmallMargin}`}
            >
              <div className={styles.sectionBar}></div>
              <h3 className={styles.sectionTitle}>Amenities</h3>
            </div>

            <div className={styles.amenitiesGrid}>
              {commonAmenities.map((amenity, i) => (
                <label
                  key={i}
                  className={`${styles.amenityLabelBase} ${formData.amenities.includes(amenity) ? styles.amenityLabelActive : styles.amenityLabelInactive}`}
                >
                  <input
                    type="checkbox"
                    checked={formData.amenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                    className={styles.amenityCheckbox}
                  />
                  <span
                    className={`${styles.amenityTextBase} ${formData.amenities.includes(amenity) ? styles.amenityTextActive : styles.amenityTextInactive}`}
                  >
                    {amenity}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Property images section */}
          <div className={styles.section}>
            <div
              className={`${styles.sectionHeader} ${styles.sectionHeaderSmallMargin}`}
            >
              <div className={styles.sectionBar}></div>
              <h3 className={styles.sectionTitle}>Property Images</h3>
            </div>

            <div className={styles.uploadArea}>
              <input
                type="file"
                multiple
                onChange={handleImgChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
                accept="image/*"
              />
              <div className={styles.uploadIconWrapper}>
                <HiUpload size={40} color="#64748b" />
              </div>
              <h4 className={styles.uploadTitle}>
                Click to upload or drag and drop
              </h4>
              <p className={styles.uploadSubtext}>
                Upload upto 10 high-quality images (PNG, JPG)
              </p>
            </div>

            {/* Upoaded imgs preview */}
            {imagePreviews.length > 0 && (
              <div className={styles.previewsGrid}>
                {imagePreviews.map((src, i) => (
                  <div key={i} className={styles.previewItem}>
                    <img
                      src={src}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => removeImg(i)}
                      className={styles.removeButton}
                    >
                      <HiX size={12} />
                    </button>
                  </div>
                ))}

                {images.length < 10 && (
                  <div className={styles.addMoreBox}>
                    <input
                      type="file"
                      multiple
                      onChange={handleImgChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      accept="image/*"
                    />
                    <HiUpload size={40} color="#64748b" />
                    <span className={styles.addMoreText}>Add More</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className={styles.footerButtons}>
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
              disabled={loading}
              onClick={() => navigate("/dashboard")}
            >
              {loading ? "Publishing..." : "Publish List"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProperty;
