import { landingPageStyles as styles } from "../../assets/dummyStyles";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import {
  HiLocationMarker,
  HiMail,
  HiOutlineLibrary,
  HiPhone,
} from "react-icons/hi";
import { Link } from "react-router-dom";

const Footer = () => {
  const quickLinks = [
    { label: "Home", path: "/" },
    { label: "Properties", path: "/properties" },
    { label: "Wishlist", path: "/wishlist" },
    { label: "Contact", path: "/contact" },
  ];

  const bottomBarLinks = [
    { path: "#", label: "Privacy Policy" },
    { path: "#", label: "Terms of Service" },
    { path: "#", label: "Cookie Settings" },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerMainGrid}>
          <div className={styles.footerBrand}>
            <div className={styles.brandLogo}>
              <div className={styles.brandIcon}>
                {" "}
                <HiOutlineLibrary size={20} />
              </div>
              Nestora
            </div>
            <p className={styles.brandDesc}>
              The most trusted platform for buying, selling, and renting premium
              real estate globally. We make property hunting seamless.
            </p>
            {/* Social Icons */}
            <div className={styles.socialIcons}>
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
                (Icon, idx) => (
                  <Link to="#" key={idx} className={styles.socialIcon}>
                    <Icon size={16} />
                  </Link>
                ),
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className={styles.footerHeading}>Company</h4>
            <ul className={styles.footerLinks}>
              {quickLinks.map((item, i) => (
                <li key={i}>
                  <Link to={item.path} className={styles.footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className={styles.footerHeading}>Support</h4>
            <ul className={styles.footerLinks}>
              <li className={styles.contactInfo}>
                <HiMail className="text-primary text-xl" />{" "}
                contact@realestate.com
              </li>
              <li className={styles.contactInfo}>
                <HiPhone className="text-primary text-xl" /> +92 333 XXXXXXX
              </li>
              <li className={styles.contactInfoStart}>
                <HiLocationMarker
                  className={`text-primary ${styles.contactIcon}`}
                />
                G11 Islamabad, Pakistan
              </li>
            </ul>
          </div>

          {/* column 4 */}
          <div>
            <h4 className={styles.footerHeading}>Newsletter</h4>
            <p className={styles.newsletterDesc}>
              Subscribe to get the latest listing and market insights directly
              in your inbox.
            </p>
            <div className={styles.newsletterInputWrapper}>
              <input
                type="email"
                placeholder="Enter your email"
                className={styles.newsletterInput}
              />
              <button className={styles.newsletterButton}>Join</button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <div className={styles.bottomBarFlex}>
            <p>
              &copy; {new Date().getFullYear()} Nestora. All rights reserved.
            </p>
            <div className={styles.footerLegalLinks}>
              {bottomBarLinks.map((item, i) => (
                <Link key={i} to={item.path} className={styles.footerLink}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className={styles.designCredit}>
            <span className="text-text-muted">Design By:</span>

            <Link
              to="https://abdulali.vercel.app"
              target="_blank"
              className={styles.designLink}
            >
              Dev Abdul Ali
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
