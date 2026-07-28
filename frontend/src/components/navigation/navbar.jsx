import { useState } from "react";
import { navbarStyles as styles } from "../../assets/dummyStyles";
import Logo from "../common/logo";
import { useAuthContext } from "../../context/authContext";
import { Link, NavLink } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logoutUser } = useAuthContext();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-full font-medium transition-all duration-200 ${
      isActive
        ? "bg-primary text-white shadow-md"
        : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
    }`;

  const navLinks = (
    <>
      {/* If user not authenticated */}
      {!user && (
        <>
          <NavLink
            to="/properties"
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Properties
          </NavLink>

          <NavLink
            to="/login"
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Login
          </NavLink>

          <NavLink
            to="/register"
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Register
          </NavLink>
        </>
      )}

      {/* If user role is buyer */}
      {user?.role === "buyer" && (
        <>
          <NavLink
            to="/"
            end
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/properties"
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Properties
          </NavLink>

          <NavLink
            to="/wishlist"
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Wishlist
          </NavLink>

          <NavLink
            to="/chat-messages"
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Messages
          </NavLink>

          <NavLink
            to="/contact"
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </NavLink>
          <NavLink
            to="/profile"
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Profile
          </NavLink>
        </>
      )}

      {/* If user role is seller */}
      {user?.role === "seller" && (
        <>
          <NavLink
            to="/dashboard"
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/profile"
            className={navLinkClass}
            onClick={() => setIsOpen(false)}
          >
            Profile
          </NavLink>
        </>
      )}

      {/* If user role is admin */}
      {user?.role === "admin" && (
        <NavLink
          to="/admin-dashboard"
          className={navLinkClass}
          onClick={() => setIsOpen(false)}
        >
          Admin Panel
        </NavLink>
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
      />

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
