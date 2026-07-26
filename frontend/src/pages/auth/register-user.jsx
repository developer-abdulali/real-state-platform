import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiEye, HiEyeOff } from "react-icons/hi";

import Navbar from "../../components/navigation/navbar";
import { registerStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";

const RegisterUser = () => {
  const { registerUser } = useAuthContext();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "buyer",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError("");
    if (success) setSuccess("");
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await registerUser(formData);

      if (res?.success) {
        setSuccess(
          "Registration successful! Redirecting to email verification...",
        );

        // Reset form
        setFormData({
          name: "",
          email: "",
          password: "",
          role: "buyer",
        });

        setShowPassword(false);

        setTimeout(() => {
          navigate("/verify-email", {
            state: { email: formData.email },
          });
        }, 1500);
      } else {
        setError(res?.message || "Registration failed.");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <div className={styles.container}>
        <div className={styles.formCard}>
          <h2 className={styles.heading}>Create Account</h2>

          <p className={styles.subheading}>
            Join our community to find or list properties.
          </p>

          {error && <div className={styles.errorMessage}>{error}</div>}

          {success && <div className={styles.successMessage}>{success}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Full Name */}
            <div>
              <label className={styles.label}>Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                className={styles.input}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className={styles.label}>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                className={styles.input}
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className={styles.label}>Password</label>

              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="********"
                  value={formData.password}
                  onChange={handleChange}
                  className={styles.input}
                  style={{ paddingRight: "45px" }}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  style={{
                    position: "absolute",
                    top: "50%",
                    right: "12px",
                    transform: "translateY(-50%)",
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    color: "#6b7280",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {showPassword ? <HiEyeOff size={20} /> : <HiEye size={20} />}
                </button>
              </div>
            </div>

            {/* Role */}
            <div>
              <label className={styles.label}>Select Role</label>

              <div className={styles.roleContainer}>
                <label
                  className={`${styles.roleLabelBase} ${
                    formData.role === "buyer"
                      ? styles.roleLabelActive
                      : styles.roleLabelInactive
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value="buyer"
                    checked={formData.role === "buyer"}
                    onChange={handleChange}
                    className={styles.hiddenRadio}
                  />
                  Buyer
                </label>

                <label
                  className={`${styles.roleLabelBase} ${
                    formData.role === "seller"
                      ? styles.roleLabelActive
                      : styles.roleLabelInactive
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value="seller"
                    checked={formData.role === "seller"}
                    onChange={handleChange}
                    className={styles.hiddenRadio}
                  />
                  Seller
                </label>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className={styles.submitButton}
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </button>

            <p className={styles.footerText}>
              Already have an account?{" "}
              <Link to="/login" className={styles.loginLink}>
                Sign in here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterUser;
