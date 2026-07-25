import { landingPageStyles as styles } from "../../assets/dummyStyles";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { HiLocationMarker, HiMail, HiPhone } from "react-icons/hi";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerMainGrid}>
          <div className={styles.footerBrand}>
            <div className={styles.brandLogo}>
              <div className={styles.brandIcon}>RE</div>
              RealEstate
            </div>
            <p className={styles.brandDesc}>
              The most trusted platform for buying, selling, and renting premium
              real estate globally. We make property hunting seamless.
            </p>
            {/* Social Icons */}
            <div className={styles.socialIcons}>
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
                (Icon, idx) => (
                  <a href="#" key={idx} className={styles.socialIcon}>
                    <Icon size={16} />
                  </a>
                ),
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className={styles.footerHeading}>Company</h4>
            <ul className={styles.footerLinks}>
              <li>
                <a href="/" className={styles.footerLink}>
                  Home
                </a>
              </li>
              <li>
                <a href="/properties" className={styles.footerLink}>
                  Properties
                </a>
              </li>
              <li>
                <a href="/wishlist" className={styles.footerLink}>
                  Wishlist
                </a>
              </li>
              <li>
                <a href="/contact" className={styles.footerLink}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className={styles.footerHeading}>Support</h4>
            <ul className={styles.footerLinks}>
              <li className={styles.contactInfo}>
                <HiMail className="text-primary text-xl" /> contact@reestate.com
              </li>
              <li className={styles.contactInfo}>
                <HiPhone className="text-primary text-xl" /> +91 1234567890
              </li>
              <li className={styles.contactInfoStart}>
                <HiLocationMarker
                  className={`text-primary ${styles.contactIcon}`}
                />
                123 Business Hub, India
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
              &copy; {new Date().getFullYear()} RealEstate. All rights reserved.
            </p>
            <div className={styles.footerLegalLinks}>
              <a href="#" className={styles.footerLink}>
                Privacy Policy
              </a>
              <a href="#" className={styles.footerLink}>
                Terms of Service
              </a>
              <a href="#" className={styles.footerLink}>
                Cookie Settings
              </a>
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
