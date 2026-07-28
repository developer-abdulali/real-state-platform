import { useState } from "react";
import { loginStyles as styles } from "../../assets/dummyStyles";
import Navbar from "../../components/navigation/navbar";
import { useAuthContext } from "../../context/authContext";
import { Link, useNavigate } from "react-router-dom";
import { HiEye, HiEyeOff } from "react-icons/hi";

const LoginUser = () => {
  const { loginUser } = useAuthContext();
  const navigate = useNavigate();

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "buyer",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  // Hadle submit form function
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setError("");
    setSuccess("");

    const res = await loginUser(formData.email, formData.password);

    if (res.success) {
      setFormData({
        name: "",
        email: "",
        password: "",
        role: "buyer",
      });

      setShowPassword(false);

      const storedUser = JSON.parse(
        localStorage.getItem("user") || sessionStorage.getItem("user"),
      );
      if (storedUser?.role === "admin") {
        navigate("/admin-dashboard");
      } else if (storedUser?.role === "seller") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } else {
      setError(res.message);
    }
    setIsLoading(false);
  };

  return (
    <div className={styles.pageContainer}>
      <Navbar />

      <div className={styles.containerCenter}>
        <div className={styles.card}>
          <h2 className={styles.title}>Welcome Back</h2>
          <p className={styles.subtitle}>
            Please enter your details to sign in
          </p>

          {error && <div className={styles.errorAlert}>{error}</div>}
          {success && <div className={styles.successMessage}>{success}</div>}

          <form className={styles.form} onSubmit={handleSubmit}>
            <div>
              <label className={styles.label}>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className={styles.input}
              />
            </div>

            <div>
              <div className={styles.passwordHeader}>
                <label className={styles.label}>Password</label>
                <Link to="/forgot-password" className={styles.forgotLink}>
                  Forgot Password?
                </Link>
              </div>

              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="********"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className={styles.input}
                  style={{ paddingRight: "40px" }}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#6b7280",
                    display: "flex",
                    alignItems: "center",
                    padding: 0,
                  }}
                >
                  {showPassword ? <HiEyeOff size={20} /> : <HiEye size={20} />}
                </button>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className={styles.submitButton}
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>

            <p className={styles.footerText}>
              Already have an account?{" "}
              <Link to="/register" className={styles.loginLink}>
                Sign up here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginUser;
