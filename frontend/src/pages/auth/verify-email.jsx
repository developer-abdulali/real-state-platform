import { useState } from "react";
import { verifyEmailStyles as styles } from "../../assets/dummyStyles";
import Navbar from "../../components/navigation/navbar";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";

const VerifyEmail = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [code, setCode] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // get passed email from register page
  const emailFromState = location.state?.email || "";
  const [email, setEmail] = useState(emailFromState);

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post(`${BACKEND_API_URL}/auth/verify-email`, {
        email,
        code,
      });

      if (res.data.success) {
        setSuccess("Email verified successfully! Redirect to login");
        setTimeout(() => navigate("/login"), 2000);
      }

      // Reset form inputs
      setCode("");
      setEmail(emailFromState ? emailFromState : "");
    } catch (err) {
      console.error("Verification failed, Please try again", err);
      setError(err.response?.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.pageContainer}>
      <Navbar />

      <div className={styles.containerCenter}>
        <div className={styles.card}>
          <h2 className={styles.title}>Verify Your Email</h2>
          <p className={styles.subtitle}>
            Enter the 6-digit code sent to your email
          </p>

          {error && <div className={styles.errorAlert}>{error}</div>}
          {success && <div className={styles.successAlert}>{success}</div>}

          <form className={styles.form} onSubmit={handleSubmit}>
            {!emailFromState && (
              <div>
                <label className={styles.label}>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  required
                  className={styles.input}
                />
              </div>
            )}

            <div>
              <label className={styles.label}>Verification Code</label>
              <input
                type="text"
                maxLength="6"
                placeholder="XXXXXX"
                value={code}
                onChange={(e) => setCode(e.target.value)}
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
              {isLoading ? "Verifying..." : "Verify Email"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
