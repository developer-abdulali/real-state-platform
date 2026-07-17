import { useState } from "react";
import { resetPasswordStyles as styles } from "../assets/dummyStyles";
import Navbar from "../components/navbar";
import axios from "axios";
import { BACKEND_API_URL } from "../config";
import { Link, useNavigate, useParams } from "react-router-dom";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return setError("Passwords not matched");
    }

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post(
        `${BACKEND_API_URL}/api/auth/reset-password`,
        { password },
      );
      if (res.data.success) {
        setSuccess(
          "Password has been reset successfully! Redirecting to login...",
        );
        setTimeout(() => navigate("/login"), 2000);
      }
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Password reset failed. Invalid token",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Navbar />

      <div className={styles.centerWrapper}>
        <div className={styles.formCard}>
          <h2 className={styles.title}>Reset Password</h2>
          <p className={styles.subtitle}>
            Create a new password for your account
          </p>

          {error && <div className={styles.errorMessage}>{error}</div>}
          {success && <div className={styles.successMessage}>{success}</div>}

          <form className={styles.form} onSubmit={handleSubmit}>
            <div>
              <label className={styles.label}>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="name@xyz.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={styles.input}
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className={styles.submitButton}
            >
              {isLoading ? "Sending Link..." : "Send Reset Link"}
            </button>
          </form>

          <p className={styles.footerText}>
            Remembered your password?{" "}
            <Link to="/login" className={styles.loginLink}>
              Back to login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
