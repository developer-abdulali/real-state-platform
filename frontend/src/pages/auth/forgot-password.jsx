import { useState } from "react";
import { forgotPasswordStyles as styles } from "../../assets/dummyStyles";
import Navbar from "../../components/navigation/navbar";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post(`${BACKEND_API_URL}/auth/forgot-password`, {
        email,
      });
      if (res.data.success) {
        setSuccess("Password reset link has been sent to your email");
        setEmail(""); // Reset input
      }
      setEmail("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not send reset link. Please try again.",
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
          <h2 className={styles.title}>Forgot Password</h2>
          <p className={styles.subtitle}>
            Enter your email address to receive a password reset link
          </p>

          {error && <div className={styles.errorMessage}>{error}</div>}
          {success && <div className={styles.successMessage}>{success}</div>}

          <form className={styles.form} onSubmit={handleSubmit}>
            <div>
              <label className={styles.label}>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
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

export default ForgotPassword;
