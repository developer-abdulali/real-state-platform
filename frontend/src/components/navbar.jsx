import React, { useState } from "react";
import { navbarStyles as styles } from "../assets/dummyStyles";
import Logo from "./logo";
import { useAuthContext } from "../context/authContext";
import { Link } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logoutUser } = useAuthContext();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = (
    <>
      {!user && (
        <Link
          to="/properties"
          className={styles.navLink}
          onClick={() => setIsOpen(false)}
        >
          Browse Properties
        </Link>
      )}

      {/* {user && user.role !== "buyer" && ( */}
      {user && user.role === "buyer" && (
        <>
          <Link
            to="/"
            className={styles.navLink}
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/properties"
            className={styles.navLink}
            onClick={() => setIsOpen(false)}
          >
            Property
          </Link>

          <Link
            to="/wishlist"
            className={styles.navLink}
            onClick={() => setIsOpen(false)}
          >
            Wishlist
          </Link>

          <Link
            to="/chat-messages"
            className={styles.navLink}
            onClick={() => setIsOpen(false)}
          >
            Messages
          </Link>

          <Link
            to="/contact"
            className={styles.navLink}
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </Link>
        </>
      )}

      {!user && (
        <>
          <Link
            to="/login"
            className={styles.navLink}
            onClick={() => setIsOpen(false)}
          >
            Login
          </Link>

          <Link
            to="/register"
            className={styles.navLink}
            onClick={() => setIsOpen(false)}
          >
            Register
          </Link>
        </>
      )}

      {user && user.role === "seller" && (
        <>
          <Link
            to="/dashboard"
            className={styles.navLink}
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </Link>
        </>
      )}

      {user && user.role === "admin" && (
        <>
          <Link
            to="/admin-dashboard"
            className={styles.navLink}
            onClick={() => setIsOpen(false)}
          >
            Admin Pannel
          </Link>
        </>
      )}
    </>
  );

  return (
    <>
      <nav className={styles.nav}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className="justify-self-start">
              <Logo />
            </div>

            {/* Nav links */}
            <div className={styles.desktopMenu}>{navLinks}</div>

            {/* Right side */}
            <div className={styles.rightSection}>
              {user ? (
                <div className={styles.userSection}>
                  <Link to="/profile" className="flex items-center">
                    <img
                      src={
                        user.profilePic ||
                        `https://ui-avatars.com/api/?name=${user.name}&background=0d6e59&color=fff`
                      }
                      alt="Profile"
                      className={styles.avatar}
                    />
                  </Link>
                  <button onClick={logoutUser} className={styles.logoutButton}>
                    Logout
                  </button>
                </div>
              ) : null}

              {/* Mobile toggle */}
              <div className={styles.mobileToggle} onClick={toggleMenu}>
                {isOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={styles.backdrop(isOpen)}
        onClick={() => setIsOpen(false)}
      ></div>

      <div className={styles.drawer(isOpen)}>
        <div className={styles.drawerHeader}>
          <Logo onClick={() => isOpen(false)} />

          <HiX
            size={28}
            onClick={() => setIsOpen(false)}
            className={styles.drawerCloseIcon}
          />
        </div>

        {/* Mobile navlinks */}
        <div className={styles.drawerNavLinks}>{navLinks}</div>

        {user && (
          <div className={styles.drawerUserSection}>
            <div className={styles.drawerUserInfo}>
              <img
                src={
                  user.profilePic ||
                  `https://ui-avatars.com/api/?name=${user.name}&background=0d6e59&color=fff`
                }
                alt="Profile"
                className={styles.drawerAvatar}
              />

              <div>
                <div className={styles.drawerUserName}>{user.name}</div>
                <div className={styles.drawerUserEmail}>{user.email}</div>
              </div>
            </div>

            <button onClick={logoutUser} className={styles.drawerLogoutButton}>
              Logout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
