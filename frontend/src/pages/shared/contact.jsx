import { useState } from "react";
import { contactStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import Navbar from "../../components/navbar";
import {
  HiOutlineAnnotation,
  HiOutlineCheckCircle,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineUser,
} from "react-icons/hi";

const Contact = () => {
  const { user } = useAuthContext();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    message: "",
    role: user?.role || "buyer",
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`${BACKEND_API_URL}/api/contact`, formData);
      if (res.data.succes) {
        setSuccess(true);
        setFormData({ ...formData, message: "" });
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to send message");
      console.log(err?.response?.data?.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {user.role !== "seller" && <Navbar />}

      <div className={styles.mainContainer}>
        <div className={styles.header}>
          <h1 className={styles.heading}>Get In Touch</h1>
          <p className={styles.subheading}>
            Have question or feedback? We'd love to hear from you. Our team is
            here to help you with anything you need.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.contactInfoContainer}>
            <div className={styles.contactInfoCard}>
              <div
                className={`${styles.contactItem} ${styles.contactItemMarginBottom}`}
              >
                <div className={styles.contactIconWrapper}>
                  <HiOutlineMail size={24} />
                </div>

                <div>
                  <div className={styles.contactTitle}>Email Us</div>
                  <div className={styles.contactDetail}>
                    support@realestate.com
                  </div>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.contactIconWrapperAlt}>
                  <HiOutlinePhone size={24} />
                </div>

                <div>
                  <div className={styles.contactTitle}>Call Us</div>
                  <div className={styles.contactDetail}>+92 333 1234567</div>
                </div>
              </div>
            </div>

            <div className={styles.quickSupportCard}>
              <h3 className={styles.quickSupportTitle}>Quick Support</h3>
              <p className={styles.quickSupportText}>
                Available 24/7 for our premium members. Your satisfaction is our
                priority.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className={styles.formCard}>
            {success ? (
              <div className={styles.successContainer}>
                <HiOutlineCheckCircle
                  size={64}
                  className={styles.successIcon}
                />
                <h2 className={styles.successTitle}>Message Sent!</h2>
                <p className={styles.successMessage}>
                  Thank you for reaching out. We've received your message and
                  will get back to you shortly.
                </p>

                <button
                  onClick={() => setSuccess(false)}
                  className={styles.successButton}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={submitHandler} className={styles.form}>
                <div className={styles.formTwoColGrid}>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>
                      <HiOutlineUser size={16} className="mr-1" /> Name
                      <input
                        type="text"
                        value={formData.name}
                        placeholder="John Doe"
                        onChange={handleInputChange}
                        className={styles.input}
                      />
                    </label>
                  </div>

                  <div className={styles.inputGroup}>
                    <label className={styles.label}>
                      <HiOutlineMail size={16} className="mr-1" /> Email
                      <input
                        type="email"
                        value={formData.email}
                        placeholder="xyz@example.com"
                        onChange={handleInputChange}
                        className={styles.input}
                      />
                    </label>
                  </div>
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>
                    <HiOutlinePhone size={16} className="mr-1" /> Phone
                    <input
                      type="text"
                      value={formData.phone}
                      placeholder="+92 333 XXXXXXX"
                      onChange={handleInputChange}
                      className={styles.input}
                    />
                  </label>
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>
                    <HiOutlineAnnotation size={16} className="mr-1" /> Message
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      rows={5}
                      placeholder="Tell us how we can help you..."
                      onChange={handleInputChange}
                      className={`${styles.input} ${styles.textarea}`}
                    />
                  </label>
                </div>

                {error && <div className={styles.errorMessage}>{error}</div>}

                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
